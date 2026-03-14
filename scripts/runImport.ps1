# scripts/runImport.ps1
# Run this from the project root in PowerShell:
#   .\scripts\runImport.ps1

Set-Location (Split-Path -Parent $PSScriptRoot)
Write-Host "Running Sanity data import..." -ForegroundColor Cyan
node --experimental-vm-modules scripts/importData.js
