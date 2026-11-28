# =============================================================================
#  PAKET KAMERASI — KURULUM (K385)
#  Ayarlari sorar, ayarlar.json'a yazar, Windows acilisina kisayol koyar.
#  Parola ve sir DUZ METIN yazilmaz: Windows'un kendi sifrelemesiyle (DPAPI)
#  yalniz bu bilgisayardaki bu kullanici acabilir.
# =============================================================================
$ErrorActionPreference = "Stop"
$Klasorum = Split-Path -Parent $MyInvocation.MyCommand.Path
$AyarDosyasi = Join-Path $Klasorum "ayarlar.json"

function Sor([string]$soru, [string]$varsayilan) {
  $c = Read-Host "$soru [$varsayilan]"
  if ([string]::IsNullOrWhiteSpace($c)) { $varsayilan } else { $c.Trim() }
}

Write-Host ""
Write-Host "=== Paket kamerası — kurulum ===" -ForegroundColor Cyan
Write-Host "Köşeli parantezdeki değer doğruysa yalnız Enter'a basın."
Write-Host ""

$ip       = Sor "Kamera IP adresi" "192.168.1.103"
$kul      = Sor "Kamera kullanıcı adı" "admin"
$parola   = Read-Host "Kamera parolası (ekranda görünmez)" -AsSecureString
$klasor   = Sor "Videoların kaydedileceği klasör" "D:\AXCALI SİPARİŞ KAYITLARI"
$adres    = Sor "Bezirga adresi" "https://bezirga.com"
$sir      = Read-Host "Bezirga kamera sırrı (size ayrıca verilecek; şimdi yoksa boş Enter)" -AsSecureString

$ayar = [ordered]@{
  kameraIp        = $ip
  kameraKullanici = $kul
  kameraParolasi  = ConvertFrom-SecureString $parola
  klasor          = $klasor
  bezirgaAdresi   = $adres.TrimEnd("/")
  bezirgaSirri    = if ($sir.Length -gt 0) { ConvertFrom-SecureString $sir } else { "" }
}
$ayar | ConvertTo-Json | Set-Content -LiteralPath $AyarDosyasi -Encoding UTF8
Write-Host "Ayarlar kaydedildi: $AyarDosyasi" -ForegroundColor Green

if (-not (Test-Path -LiteralPath $klasor)) {
  Write-Host "UYARI: klasör bulunamadı: $klasor" -ForegroundColor Red
}

# Windows acilisinda kendiliginden baslasin (simge durumunda, pencere gorunur kalir).
$cevap = Sor "Windows açılışında kendiliğinden başlasın mı? (E/H)" "E"
if ($cevap -match '^[EeYy]') {
  $baslangic = [Environment]::GetFolderPath("Startup")
  $kisayol = (New-Object -ComObject WScript.Shell).CreateShortcut((Join-Path $baslangic "Bezirga Paket Kamerasi.lnk"))
  $kisayol.TargetPath = "powershell.exe"
  $kisayol.Arguments = "-NoProfile -ExecutionPolicy Bypass -WindowStyle Minimized -File `"$(Join-Path $Klasorum 'kayit-programi.ps1')`""
  $kisayol.WorkingDirectory = $Klasorum
  $kisayol.Save()
  Write-Host "Açılış kısayolu eklendi." -ForegroundColor Green
}
Write-Host ""
Write-Host "Kurulum bitti. Denemek için: kayit-deneme.cmd" -ForegroundColor Cyan
Read-Host "Kapatmak için Enter"
