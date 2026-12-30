# Renders the PNG app icons from tools/icons/*.svg and app/icon-v2.svg with headless Edge: tools\icons\render.ps1
$edge = "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
$root = (Resolve-Path "$PSScriptRoot\..\..").Path
$out = Join-Path $root 'app\icons'
New-Item -ItemType Directory -Force $out | Out-Null
$prof = Join-Path $env:TEMP 'mhtri-icon-profile'
$jobs = @(
  @('app\icon-v2.svg', 'icon-192-v2.png', 192), @('app\icon-v2.svg', 'icon-512-v2.png', 512),
  @('tools\icons\maskable.svg', 'maskable-192-v2.png', 192), @('tools\icons\maskable.svg', 'maskable-512-v2.png', 512),
  @('tools\icons\full.svg', 'apple-touch-icon-v2.png', 180)
)
foreach ($j in $jobs) {
  $svg = (Resolve-Path (Join-Path $root $j[0])).Path -replace '\\', '/'
  $n = $j[2]
  $html = Join-Path $env:TEMP 'mhtri-icon.html'
  "<html><body style='margin:0;background:transparent'><img src='file:///$svg' width='$n' height='$n' style='display:block'></body></html>" | Set-Content -Encoding utf8 $html
  $png = Join-Path $out $j[1]
  & $edge --headless=new --disable-gpu --hide-scrollbars --default-background-color=00000000 --user-data-dir="$prof" --window-size="$n,$n" --screenshot="$png" "file:///$($html -replace '\\','/')" 2>$null | Out-Null
  $png
}
