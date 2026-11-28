# =============================================================================
#  PAKET KAMERASI — KAYIT PROGRAMI (K385)
# -----------------------------------------------------------------------------
#  Paketleme bilgisayarinda calisir. Bezirga'ya 2 sn'de bir «yeni komut var mi»
#  diye sorar; BASLAT gelince kameradan kayda baslar, BITIR gelince ya da
#  7. dakikada durur ve videoyu siparis numarasiyla klasore koyar.
#
#  Iki kip:
#    kayit-programi.ps1           -> Bezirga'dan komut bekler (gunluk kullanim)
#    kayit-programi.ps1 -Deneme   -> Bezirga'siz: siparis no yazip Enter ile
#                                    baslat, bos Enter ile bitir (deneme icin)
#
#  Kurallar (kullanici kararlari 28.11.2026):
#    · Surekli kayit YOK: yalniz komutla kaydeder.
#    · Hicbir videoyu SILMEZ, uzerine YAZMAZ.
#    · 7 dk tavani ffmpeg'in kendisinde (-t 420): program cokse bile kayit biter.
#    · Video parcali MP4: elektrik/program kesilse de o ana kadarki goruntu izlenir.
#    · Kamera parolasi ve Bezirga sirri yalniz bu bilgisayarda, Windows
#      kullanicisina kilitli sifreli durur (kurulum.ps1 yazar).
# =============================================================================
param([switch]$Deneme)

$ErrorActionPreference = "Stop"
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$Klasorum   = Split-Path -Parent $MyInvocation.MyCommand.Path
$AyarDosyasi = Join-Path $Klasorum "ayarlar.json"
$Gunluk     = Join-Path $Klasorum "kayit-programi.log"
$TavanSn    = 420
$SormaMs    = 2000
$EnAzBosGB  = 1

function Yaz([string]$m, [string]$renk = "Gray") {
  $satir = "{0}  {1}" -f (Get-Date -Format "yyyy-MM-dd HH:mm:ss"), $m
  Write-Host $satir -ForegroundColor $renk
  Add-Content -LiteralPath $Gunluk -Value $satir -Encoding UTF8
}

function SifreCoz([string]$sifreli) {
  $g = ConvertTo-SecureString $sifreli
  [Runtime.InteropServices.Marshal]::PtrToStringAuto(
    [Runtime.InteropServices.Marshal]::SecureStringToBSTR($g))
}

# --- Ayarlar ------------------------------------------------------------------
if (-not (Test-Path -LiteralPath $AyarDosyasi)) {
  Write-Host "Ayar dosyasi yok. Once kurulum.cmd'yi calistirin." -ForegroundColor Red
  Read-Host "Kapatmak icin Enter"; exit 1
}
$A = Get-Content -LiteralPath $AyarDosyasi -Raw -Encoding UTF8 | ConvertFrom-Json
$Parola = SifreCoz $A.kameraParolasi
$Akis = "rtsp://{0}:{1}@{2}:554/Streaming/Channels/101" -f $A.kameraKullanici, [Uri]::EscapeDataString($Parola), $A.kameraIp
$Sir = if ($A.bezirgaSirri) { SifreCoz $A.bezirgaSirri } else { "" }
$Basliklar = @{ Authorization = "Bearer $Sir" }

$ffmpeg = (Get-Command ffmpeg -ErrorAction SilentlyContinue).Source
if (-not $ffmpeg) { Yaz "ffmpeg bulunamadi. 'winget install Gyan.FFmpeg' ile kurun." "Red"; Read-Host "Enter"; exit 1 }
if (-not (Test-Path -LiteralPath $A.klasor)) { Yaz "Kayit klasoru yok: $($A.klasor)" "Red"; Read-Host "Enter"; exit 1 }

# --- Tek kopya: iki program ayni anda kamerayi kaydetmesin ---------------------
$kilit = New-Object System.Threading.Mutex($false, "Global\BezirgaPaketKamerasi")
if (-not $kilit.WaitOne(0)) { Write-Host "Kayit programi zaten calisiyor." -ForegroundColor Yellow; Start-Sleep 5; exit 0 }

# --- Bildirimler: ag kesilirse kaybolmaz, sonraki turda yeniden gonderilir -------
$Bekleyen = New-Object System.Collections.ArrayList
function Bildir([hashtable]$govde) {
  if ($Deneme) { Yaz ("[deneme] bildirim: " + ($govde | ConvertTo-Json -Compress)); return }
  [void]$Bekleyen.Add($govde)
  BekleyenleriGonder
}
function BekleyenleriGonder {
  while ($Bekleyen.Count -gt 0) {
    $g = $Bekleyen[0]
    try {
      Invoke-RestMethod -Method Post -Uri "$($A.bezirgaAdresi)/api/paket-kamera/durum" -Headers $Basliklar `
        -ContentType "application/json; charset=utf-8" `
        -Body ([Text.Encoding]::UTF8.GetBytes(($g | ConvertTo-Json -Compress))) -TimeoutSec 10 | Out-Null
      $Bekleyen.RemoveAt(0)
    } catch {
      Yaz "Bildirim gonderilemedi, yeniden denenecek: $($_.Exception.Message)" "Yellow"
      return
    }
  }
}

# --- Kayit ----------------------------------------------------------------------
$Kayit = $null   # @{ surec; komutId; parca; hedef; basladi }

function GuvenliAd([string]$s) { ($s -replace '[\\/:*?"<>|\s]', '-').Trim('-') }

function KayitBaslat([string]$komutId, [string]$siparis) {
  if ($Kayit) { KayitBitir $false }   # karar: yeni siparis okutulunca onceki kapanip kaydedilir

  $surucu = (Get-Item -LiteralPath $A.klasor).PSDrive
  $bosGB = [math]::Round($surucu.Free / 1GB, 1)
  if ($bosGB -lt $EnAzBosGB) {
    Yaz "Disk dolu ($bosGB GB bos) — kayit BASLAMADI." "Red"
    Bildir @{ komutId = $komutId; durum = "HATA"; sebep = "Diskte yer yok ($bosGB GB boş)" }
    return
  }

  $ad = "{0}_{1}" -f (GuvenliAd $siparis), (Get-Date -Format "yyyy-MM-dd_HH-mm-ss")
  $hedef = Join-Path $A.klasor "$ad.mp4"
  $n = 2
  while (Test-Path -LiteralPath $hedef) { $hedef = Join-Path $A.klasor "$ad`_$n.mp4"; $n++ }   # uzerine yazmaz
  $parca = "$hedef.part"

  $bilgi = New-Object System.Diagnostics.ProcessStartInfo
  $bilgi.FileName = $ffmpeg
  $bilgi.Arguments = ('-hide_banner -loglevel error -nostats -rtsp_transport tcp -i "{0}" -t {1} -c:v copy -c:a aac ' +
    '-f mp4 -movflags +frag_keyframe+empty_moov+default_base_moof "{2}"') -f $Akis, $TavanSn, $parca
  $bilgi.UseShellExecute = $false
  $bilgi.RedirectStandardInput = $true
  $bilgi.CreateNoWindow = $true
  $surec = [Diagnostics.Process]::Start($bilgi)

  # «Basladi» ancak dosya gercekten buyumeye baslayinca denir (ekran buna guvenir).
  $sinir = (Get-Date).AddSeconds(10)
  while ((Get-Date) -lt $sinir) {
    if ($surec.HasExited) { break }
    if ((Test-Path -LiteralPath $parca) -and (Get-Item -LiteralPath $parca).Length -gt 0) { break }
    Start-Sleep -Milliseconds 250
  }
  if ($surec.HasExited -or -not (Test-Path -LiteralPath $parca) -or (Get-Item -LiteralPath $parca).Length -eq 0) {
    if (-not $surec.HasExited) { $surec.Kill() }
    Yaz "Kameraya baglanilamadi — kayit BASLAMADI ($($A.kameraIp))." "Red"
    Bildir @{ komutId = $komutId; durum = "HATA"; sebep = "Kameraya bağlanılamadı ($($A.kameraIp))" }
    return
  }
  $script:Kayit = @{ surec = $surec; komutId = $komutId; parca = $parca; hedef = $hedef; basladi = Get-Date }
  Yaz "● KAYIT BASLADI — $siparis" "Red"
  Bildir @{ komutId = $komutId; durum = "BASLADI" }
}

function KayitBitir([bool]$otomatik) {
  $k = $script:Kayit
  if (-not $k) { return }
  if (-not $k.surec.HasExited) {
    try { $k.surec.StandardInput.Write("q"); $k.surec.StandardInput.Flush() } catch {}
    if (-not $k.surec.WaitForExit(10000)) { $k.surec.Kill(); $k.surec.WaitForExit(3000) | Out-Null }
  }
  $script:Kayit = $null
  $sure = [math]::Round(((Get-Date) - $k.basladi).TotalSeconds)
  if (Test-Path -LiteralPath $k.parca) {
    # Kayit sirasinda PARCALI MP4 yaziliyor (elektrik kesilse de izlenebilsin diye). Hikvision
    # VSPlayer o bicimi acmiyor («Invalid», 29.11.2026). Bitince NORMAL MP4'e cevrilir: goruntu
    # yeniden islenmez (-c copy), ~1 sn. Cevirme basarisizsa parcali dosya oldugu gibi kalir —
    # video hicbir durumda kaybolmaz.
    & $ffmpeg -hide_banner -loglevel error -y -i $k.parca -c copy -movflags +faststart -f mp4 $k.hedef
    $cevrildi = ($LASTEXITCODE -eq 0) -and (Test-Path -LiteralPath $k.hedef) -and
      ((Get-Item -LiteralPath $k.hedef).Length -ge 0.5 * (Get-Item -LiteralPath $k.parca).Length)
    if ($cevrildi) {
      Remove-Item -LiteralPath $k.parca
    } else {
      Yaz "Normal MP4'e cevrilemedi; parcali dosya oldugu gibi birakildi." "Yellow"
      if (Test-Path -LiteralPath $k.hedef) { Remove-Item -LiteralPath $k.hedef }
      Move-Item -LiteralPath $k.parca -Destination $k.hedef
    }
    $boyut = (Get-Item -LiteralPath $k.hedef).Length
    $dosya = Split-Path -Leaf $k.hedef
    Yaz ("✓ Video kaydedildi: {0}  ({1} sn, {2} MB){3}" -f $dosya, $sure, [math]::Round($boyut / 1MB, 1), $(if ($otomatik) { "  [7 dk doldu]" } else { "" })) "Green"
    Bildir @{ komutId = $k.komutId; durum = "KAYDEDILDI"; dosya = $dosya; sureSn = $sure; boyutBayt = $boyut; otomatik = $otomatik }
  } else {
    Yaz "Kayit bitti ama dosya bulunamadi." "Red"
    Bildir @{ komutId = $k.komutId; durum = "HATA"; sebep = "Kayıt dosyası oluşmadı" }
  }
}

function TavanKontrol {
  if ($script:Kayit -and $script:Kayit.surec.HasExited) { KayitBitir $true }
}

# --- Ana dongu ---------------------------------------------------------------------
Yaz "Kayit programi basladi. Kamera $($A.kameraIp) · klasor $($A.klasor)" "Cyan"

if ($Deneme) {
  Yaz "DENEME KIPI — Bezirga'ya baglanmaz. Siparis no yazip Enter: baslat. Bos Enter: bitir. 'cik': cikis." "Cyan"
  $sayac = 0
  while ($true) {
    $g = Read-Host "Siparis no"
    TavanKontrol
    if ($g -eq "cik") { KayitBitir $false; break }
    if ([string]::IsNullOrWhiteSpace($g)) { KayitBitir $false } else { $sayac++; KayitBaslat "deneme-$sayac" $g.Trim() }
  }
  exit 0
}

if (-not $Sir) { Yaz "Bezirga sirri ayarlanmamis. kurulum.cmd'yi yeniden calistirin." "Red"; Read-Host "Enter"; exit 1 }

$imlec = $null
$gorulen = New-Object 'System.Collections.Generic.HashSet[string]'
$sonHataYazildi = $false
while ($true) {
  TavanKontrol
  BekleyenleriGonder
  try {
    $adres = "$($A.bezirgaAdresi)/api/paket-kamera/komut"
    if ($imlec) { $adres += "?sonra=" + [Uri]::EscapeDataString($imlec) }
    $c = Invoke-RestMethod -Method Get -Uri $adres -Headers $Basliklar -TimeoutSec 10
    if ($sonHataYazildi) { Yaz "Bezirga baglantisi geri geldi." "Green"; $sonHataYazildi = $false }
    if (-not $imlec) { $imlec = $c.sunucuAni }
    foreach ($k in $c.komutlar) {
      $imlec = $k.an
      if (-not $gorulen.Add($k.id)) { continue }
      switch ($k.komut) {
        "BASLA" { KayitBaslat $k.id $k.siparisKodu }
        "BITIR" {
          if ($script:Kayit -and $script:Kayit.komutId -eq $k.baslaKomutId) { KayitBitir $false }
          else { Yaz "Bitir komutu geldi ama o kayit acik degil ($($k.siparisKodu))." "Yellow" }
        }
        default { Yaz "Okunamayan komut atlandi: $($k.id)" "Yellow" }
      }
    }
  } catch {
    if (-not $sonHataYazildi) { Yaz "Bezirga'ya ulasilamiyor: $($_.Exception.Message)" "Yellow"; $sonHataYazildi = $true }
  }
  Start-Sleep -Milliseconds $SormaMs
}
