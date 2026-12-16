# Pack Coolice upload ZIP for sell_app
# Run from anywhere: powershell -File G:\Projects\sell_app\deploy\scripts\pack-host.ps1

$ErrorActionPreference = "Stop"
$Root = Resolve-Path (Join-Path $PSScriptRoot "..\..")
$Stage = Join-Path $Root "deploy\dist\_stage"
$OutDir = Join-Path $Root "deploy\dist"
$Zip = Join-Path $OutDir "sell_app-HOST.zip"

Write-Host "Root: $Root"
if (Test-Path $Stage) { Remove-Item -Recurse -Force $Stage }
New-Item -ItemType Directory -Force -Path $Stage | Out-Null
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

$copyDirs = @("prisma", "public", "src", "scripts")
foreach ($d in $copyDirs) {
  $src = Join-Path $Root $d
  if (Test-Path $src) {
    Write-Host "Copy dir $d"
    Copy-Item -Recurse -Force $src (Join-Path $Stage $d)
  }
}

# deploy docs/schema without dist (avoids recursive copy into _stage)
$deployHost = Join-Path $Root "deploy\host"
$deployKeys = Join-Path $Root "deploy\КЛЮЧОВЕ-КАКВО-ТРЯБВА.txt"
New-Item -ItemType Directory -Force -Path (Join-Path $Stage "deploy\host") | Out-Null
if (Test-Path $deployHost) {
  Copy-Item -Recurse -Force (Join-Path $deployHost "*") (Join-Path $Stage "deploy\host")
}
if (Test-Path $deployKeys) {
  Copy-Item -Force $deployKeys (Join-Path $Stage "deploy\КЛЮЧОВЕ-КАКВО-ТРЯБВА.txt")
}

$copyFiles = @(
  "package.json", "package-lock.json", "next.config.ts", "tsconfig.json",
  "postcss.config.mjs", "tailwind.config.ts", "next-env.d.ts",
  ".env.production.example", ".eslintrc.json", "README.md"
)
foreach ($f in $copyFiles) {
  $src = Join-Path $Root $f
  if (Test-Path $src) {
    Copy-Item -Force $src (Join-Path $Stage $f)
  }
}

# Host scripts at package root (same UX as Find 100K)
$hostFiles = @("INSTALL.sh", "RESTART.sh", "KEEP-ALIVE.sh", ".htaccess",
  "НАПРАВИ-САМО-ТОВА.txt", "ЗА-ФИЛИП-ПРОСТО.txt", "CRON.txt")
foreach ($f in $hostFiles) {
  $src = Join-Path $Root "deploy\host\$f"
  if (Test-Path $src) {
    Copy-Item -Force $src (Join-Path $Stage $f)
  }
}
Copy-Item -Force (Join-Path $Root "deploy\host\schema.prisma.mysql") (Join-Path $Stage "schema.prisma.mysql")
Copy-Item -Force (Join-Path $Root "deploy\КЛЮЧОВЕ-КАКВО-ТРЯБВА.txt") (Join-Path $Stage "КЛЮЧОВЕ-КАКВО-ТРЯБВА.txt")

# Empty runtime dirs
New-Item -ItemType Directory -Force -Path (Join-Path $Stage "uploads") | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $Stage "data") | Out-Null
Set-Content -Path (Join-Path $Stage "uploads\.gitkeep") -Value ""
Set-Content -Path (Join-Path $Stage "data\.gitkeep") -Value ""

# Strip local sqlite from package if copied
Get-ChildItem (Join-Path $Stage "prisma") -Filter "*.db*" -ErrorAction SilentlyContinue | Remove-Item -Force

if (Test-Path $Zip) { Remove-Item -Force $Zip }
Write-Host "Zipping..."
Compress-Archive -Path (Join-Path $Stage "*") -DestinationPath $Zip -CompressionLevel Optimal
$len = (Get-Item $Zip).Length
Write-Host ("OK: {0} ({1:N1} MB)" -f $Zip, ($len / 1MB))

# Cleanup stage (keep zip)
Remove-Item -Recurse -Force $Stage
Write-Host "Done."
