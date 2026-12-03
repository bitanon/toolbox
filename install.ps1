# Installs the `bitanon` command on Windows from the latest GitHub release.
#
#   irm https://raw.githubusercontent.com/bitanon/toolbox/main/install.ps1 | iex
#
# Environment:
#   BITANON_VERSION      version to install, e.g. 0.1.0 (default: latest)
#   BITANON_INSTALL_DIR  where to put bitanon.exe (default: %LOCALAPPDATA%\bitanon\bin)
$ErrorActionPreference = 'Stop'

$repo = 'https://github.com/bitanon/toolbox'
$dir = if ($env:BITANON_INSTALL_DIR) { $env:BITANON_INSTALL_DIR } else { Join-Path $env:LOCALAPPDATA 'bitanon\bin' }

if (-not [Environment]::Is64BitOperatingSystem) { throw 'bitanon needs 64-bit Windows.' }

$version = $env:BITANON_VERSION
if (-not $version) {
  $release = Invoke-RestMethod 'https://api.github.com/repos/bitanon/toolbox/releases/latest' -Headers @{ 'User-Agent' = 'bitanon-install' }
  $version = $release.tag_name
}
$version = $version.TrimStart('v')

$name = "bitanon-$version-windows-x64"
$tmp = Join-Path ([IO.Path]::GetTempPath()) ([Guid]::NewGuid())
New-Item -ItemType Directory -Path $tmp | Out-Null
try {
  Write-Host "Downloading bitanon $version for windows-x64"
  $zip = Join-Path $tmp "$name.zip"
  Invoke-WebRequest "$repo/releases/download/v$version/$name.zip" -OutFile $zip -UseBasicParsing
  $sums = (Invoke-WebRequest "$repo/releases/download/v$version/SHA256SUMS" -UseBasicParsing).Content
  if ($sums -is [byte[]]) { $sums = [Text.Encoding]::UTF8.GetString($sums) }
  $want = ($sums -split "`n" | Where-Object { $_ -match " $([regex]::Escape("$name.zip"))\s*$" }) -replace ' .*', ''
  $got = (Get-FileHash $zip -Algorithm SHA256).Hash.ToLower()
  if (-not $want -or $want.Trim() -ne $got) { throw "Checksum mismatch for $name.zip" }

  Expand-Archive $zip -DestinationPath $tmp
  New-Item -ItemType Directory -Force -Path $dir | Out-Null
  Move-Item -Force (Join-Path $tmp "$name\bitanon.exe") (Join-Path $dir 'bitanon.exe')
  Write-Host "Installed $dir\bitanon.exe"

  $userPath = [Environment]::GetEnvironmentVariable('Path', 'User')
  if (($userPath -split ';') -notcontains $dir) {
    [Environment]::SetEnvironmentVariable('Path', "$dir;$userPath", 'User')
    Write-Host "Added $dir to your PATH. Open a new terminal to use bitanon."
  }
} finally {
  Remove-Item -Recurse -Force $tmp
}
