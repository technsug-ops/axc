# =============================================================================
#  PAKET KAMERASI — ESKI VIDEOLARI DUZELT (K385, 29.11.2026)
#  29.11'den once kaydedilen siparis videolari «parcali MP4» bicimindeydi ve
#  Hikvision VSPlayer acmiyordu. Bu betik her videonun NORMAL MP4 kopyasini
#  yanina «_duzeltilmis» ekiyle yazar. Goruntu yeniden islenmez.
#  ORIJINALE DOKUNMAZ, HICBIR SEY SILMEZ. Zaten duzeltilmis olani atlar.
# =============================================================================
$Klasorum = Split-Path -Parent $MyInvocation.MyCommand.Path
$A = Get-Content -LiteralPath (Join-Path $Klasorum "ayarlar.json") -Raw -Encoding UTF8 | ConvertFrom-Json
$ffmpeg = (Get-Command ffmpeg -ErrorAction SilentlyContinue).Source
if (-not $ffmpeg) { Write-Host "ffmpeg bulunamadı." -ForegroundColor Red; Read-Host "Enter"; exit 1 }

$sayi = 0
Get-ChildItem -LiteralPath $A.klasor -Filter *.mp4 |
  Where-Object { $_.BaseName -notlike "*_duzeltilmis" -and $_.BaseName -notlike "DENEME_*" } |
  ForEach-Object {
    $hedef = Join-Path $_.DirectoryName ($_.BaseName + "_duzeltilmis.mp4")
    if (Test-Path -LiteralPath $hedef) { return }
    & $ffmpeg -hide_banner -loglevel error -i $_.FullName -c copy -movflags +faststart -f mp4 $hedef
    if ($LASTEXITCODE -eq 0) { Write-Host "✓ $($_.Name) → $(Split-Path -Leaf $hedef)" -ForegroundColor Green; $sayi++ }
    else { Write-Host "✗ $($_.Name) çevrilemedi" -ForegroundColor Red }
  }
Write-Host ""
Write-Host "$sayi video düzeltildi. Orijinaller yerinde duruyor." -ForegroundColor Cyan
Read-Host "Kapatmak için Enter"
