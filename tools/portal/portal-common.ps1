# Shared helpers for the Meta Portal scripts. Each script writes a .log next to itself.
param()
$ErrorActionPreference = 'Continue'
$script:LogFile = $null
function Log($m) { $line = "[{0}] {1}" -f (Get-Date -Format 'HH:mm:ss'), $m; Write-Host $line; if ($script:LogFile) { Add-Content -Path $script:LogFile -Value $line } }
function Find-Adb {
  # adb on the PATH, next to these scripts, or in a platform-tools folder in Downloads
  $c = Get-Command adb -ErrorAction SilentlyContinue
  if ($c) { return $c.Source }
  foreach ($p in @((Join-Path $PSScriptRoot 'adb.exe'), (Join-Path $PSScriptRoot 'platform-tools\adb.exe'))) { if (Test-Path $p) { return $p } }
  $dl = Join-Path $env:USERPROFILE 'Downloads'
  $hit = Get-ChildItem -Path $dl -Filter adb.exe -Recurse -ErrorAction SilentlyContinue -Depth 3 | Select-Object -First 1
  if ($hit) { return $hit.FullName }
  return $null
}
$script:Adb = Find-Adb
function Run-Adb([string[]]$a) {
  $out = (& $script:Adb @a 2>&1 | ForEach-Object { "$_" }) -join "`n"
  Log ("adb " + ($a -join ' ') + "  [exit $LASTEXITCODE]`n" + $out.TrimEnd()); return $out
}
function Start-PortalScript([string]$name) {
  $script:LogFile = Join-Path $PSScriptRoot ($name + '.log'); Set-Content $script:LogFile ''
  if (-not $script:Adb) { Log 'adb was not found. Download Android "platform-tools" from https://developer.android.com/tools/releases/platform-tools, unzip it into Downloads (or next to these scripts) and run this again.'; Finish; exit 1 }
  Log "Using adb: $script:Adb"
}
function Connect-Portal([string]$Ip) {
  # USB first; otherwise Wi-Fi ADB on <ip>:5555. Picks one device, so other Portals on Wi-Fi ADB are left alone.
  $env:ANDROID_SERIAL = $null
  $d = Run-Adb @('devices','-l')
  if ($d -match '\sunauthorized') { Log 'The Portal is asking to allow this computer: tick "Always allow", tap Allow on its screen, then run this again.'; return $false }
  $ready = @([regex]::Matches($d, '(?m)^(\S+)\s+device\s') | ForEach-Object { $_.Groups[1].Value })
  $usb = @($ready | Where-Object { $_ -notmatch ':\d+$' })
  if ($usb.Count -gt 1) { Log 'More than one Android device is plugged in by USB. Leave only the Portal plugged in and run this again.'; return $false }
  if ($usb.Count -eq 1) { $env:ANDROID_SERIAL = $usb[0]; return $true }
  if ($Ip) {
    Run-Adb @('connect', "$($Ip):5555") | Out-Null; Start-Sleep 2; $d = Run-Adb @('devices','-l')
    if ($d -match ('(?m)^' + [regex]::Escape("$($Ip):5555") + '\s+device\s')) { $env:ANDROID_SERIAL = "$($Ip):5555"; return $true }
  }
  Log 'NO PORTAL FOUND: plug in the USB-C cable (on the Portal Go it is under the handle, behind a rubber cover; photo: https://developers.meta.com/vr/documentation/android-apps/portal-setup/), turn on Settings > Debug > ADB Enabled, and tap Allow on the Portal. For Wi-Fi, pass -Ip <portal address> after running 1-install once over USB.'
  return $false
}
function Get-PortalSdk { $n = 0; [void][int]::TryParse((Run-Adb @('shell','getprop','ro.build.version.sdk')).Trim(), [ref]$n); return $n }
function Finish { Log 'DONE'; Write-Host ''; Write-Host 'Finished. You can close this window.'; if ($Host.Name -eq 'ConsoleHost') { Read-Host 'Press Enter to close' | Out-Null } }
