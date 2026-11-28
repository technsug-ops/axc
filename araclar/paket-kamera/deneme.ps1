# Paket kamerasi - ADIM 1 DENEMESI
# Kameradan 10 saniyelik bir video alir ve kayit klasorune yazar.
# Hicbir seyi silmez, Bezirga'ya dokunmaz. Parola yalniz bu bilgisayarda kalir,
# hicbir dosyaya yazilmaz.

$KameraIp   = "192.168.1.103"
$Kullanici  = "admin"
$Klasor     = "D:\AXCALI SİPARİŞ KAYITLARI"
$Sure       = 10

Write-Host ""
Write-Host "=== Paket kamerası — 10 saniyelik deneme ===" -ForegroundColor Cyan

# 1) ffmpeg var mi?
$ffmpeg = Get-Command ffmpeg -ErrorAction SilentlyContinue
if (-not $ffmpeg) {
  Write-Host "ffmpeg bulunamadı. Kurmak için PowerShell'e şunu yazın:" -ForegroundColor Red
  Write-Host "   winget install Gyan.FFmpeg"
  Write-Host "Kurulum bitince bu pencereyi kapatıp denemeyi yeniden açın."
  Read-Host "Kapatmak için Enter"
  exit 1
}

# 2) Kamera agda gorunuyor mu?
if (-not (Test-Connection -ComputerName $KameraIp -Count 1 -Quiet)) {
  Write-Host "Kamera ($KameraIp) ağda yanıt vermiyor. Kamera açık mı, bilgisayar aynı ağda mı?" -ForegroundColor Red
  Read-Host "Kapatmak için Enter"
  exit 1
}
Write-Host "Kamera ağda görünüyor: $KameraIp" -ForegroundColor Green

# 3) Klasor var mi?
if (-not (Test-Path -LiteralPath $Klasor)) {
  Write-Host "Kayıt klasörü bulunamadı: $Klasor" -ForegroundColor Red
  Read-Host "Kapatmak için Enter"
  exit 1
}

# 4) Parola (ekranda gorunmez, dosyaya yazilmaz)
$guvenli = Read-Host "Kamera parolası ($Kullanici)" -AsSecureString
$parola  = [Runtime.InteropServices.Marshal]::PtrToStringAuto(
             [Runtime.InteropServices.Marshal]::SecureStringToBSTR($guvenli))
$parolaUrl = [Uri]::EscapeDataString($parola)

$akis  = "rtsp://${Kullanici}:${parolaUrl}@${KameraIp}:554/Streaming/Channels/101"
$damga = Get-Date -Format "yyyy-MM-dd_HH-mm-ss"
$hedef = Join-Path $Klasor "DENEME_$damga.mp4"

Write-Host "$Sure saniye kaydediliyor..."
& $ffmpeg.Source -hide_banner -loglevel error -rtsp_transport tcp -i $akis `
  -t $Sure -c:v copy -c:a aac -movflags +faststart $hedef
$kod = $LASTEXITCODE

if ($kod -eq 0 -and (Test-Path -LiteralPath $hedef)) {
  $mb = [math]::Round((Get-Item -LiteralPath $hedef).Length / 1MB, 2)
  Write-Host ""
  Write-Host "BAŞARILI: $hedef  ($mb MB / $Sure sn)" -ForegroundColor Green
  Write-Host "Videoyu açıp görüntü ve sesi kontrol edin. Bu satırı bana iletin."
} else {
  Write-Host ""
  Write-Host "KAYIT ALINAMADI (ffmpeg çıkış kodu $kod)." -ForegroundColor Red
  Write-Host "Yukarıdaki kırmızı satırların ekran görüntüsünü bana gönderin."
  Write-Host "Sık sebep: parola yanlış ya da kamerada RTSP kapalı."
}
Read-Host "Kapatmak için Enter"
