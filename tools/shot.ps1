# Screenshot app pages with headless Edge at phone size: tools\shot.ps1 <outdir> '#/monsters' '#/monster/1/damage' ...
param([string]$Out, [Parameter(ValueFromRemainingArguments = $true)][string[]]$Hashes)
$edge = "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
$index = (Resolve-Path "$PSScriptRoot\..\app\index.html").Path -replace '\\', '/'
New-Item -ItemType Directory -Force $Out | Out-Null
$prof = Join-Path $Out 'profile'
$i = 0
foreach ($h in $Hashes) {
  $i++
  $png = Join-Path $Out ("{0:D2}.png" -f $i)
  & $edge --headless=new --disable-gpu --hide-scrollbars --user-data-dir="$prof" --window-size=480,900 --virtual-time-budget=4000 --screenshot="$png" "file:///$index$h" 2>$null | Out-Null
  "$png  $h"
}
