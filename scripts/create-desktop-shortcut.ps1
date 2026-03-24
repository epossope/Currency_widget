$projectRoot = Split-Path -Parent $PSScriptRoot
$distDir = Join-Path $projectRoot "dist"

if (-not (Test-Path $distDir)) {
  throw "Folder not found: $distDir. Build the app first (npm run dist:portable)."
}

$portableExe = Get-ChildItem -Path $distDir -Filter "*.exe" |
  Where-Object { $_.Name -notlike "*Setup*" } |
  Sort-Object LastWriteTime -Descending |
  Select-Object -First 1

if (-not $portableExe) {
  throw "Portable EXE not found in $distDir. Run npm run dist:portable."
}

$desktopDir = [Environment]::GetFolderPath("Desktop")
$shortcutPath = Join-Path $desktopDir "Currency Widget.lnk"

$wshShell = New-Object -ComObject WScript.Shell
$shortcut = $wshShell.CreateShortcut($shortcutPath)
$shortcut.TargetPath = $portableExe.FullName
$shortcut.WorkingDirectory = $portableExe.DirectoryName
$shortcut.IconLocation = "$($portableExe.FullName),0"
$shortcut.Description = "Currency Widget desktop app"
$shortcut.Save()

Write-Output "Shortcut created: $shortcutPath"
Write-Output "Target: $($portableExe.FullName)"
