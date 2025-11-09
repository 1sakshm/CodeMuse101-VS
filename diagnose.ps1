# CodeMuse Quick Fix Script

# This script will help diagnose and fix common issues

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "CodeMuse Extension Diagnostics" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# Check if extension directory exists
$extensionPath = "C:\Users\Saksham\codemuse-vscode"
if (Test-Path $extensionPath) {
    Write-Host "[OK] Extension directory exists" -ForegroundColor Green
} else {
    Write-Host "[ERROR] Extension directory not found!" -ForegroundColor Red
    exit 1
}

# Check if dist folder exists
$distPath = "$extensionPath\dist"
if (Test-Path $distPath) {
    Write-Host "[OK] Dist folder exists" -ForegroundColor Green
} else {
    Write-Host "[ERROR] Dist folder not found - extension not built!" -ForegroundColor Red
    Write-Host "Run: cd $extensionPath && npm run build" -ForegroundColor Yellow
    exit 1
}

# Check if extension.js exists
$extensionJs = "$distPath\extension.js"
if (Test-Path $extensionJs) {
    Write-Host "[OK] extension.js exists" -ForegroundColor Green
} else {
    Write-Host "[ERROR] extension.js not found!" -ForegroundColor Red
    exit 1
}

# Check if node_modules exists
$nodeModules = "$extensionPath\node_modules"
if (Test-Path $nodeModules) {
    Write-Host "[OK] node_modules exists" -ForegroundColor Green
} else {
    Write-Host "[WARNING] node_modules not found - dependencies not installed" -ForegroundColor Yellow
    Write-Host "Run: cd $extensionPath && npm install" -ForegroundColor Yellow
}

# Check if .vsix file exists
$vsixFiles = Get-ChildItem -Path $extensionPath -Filter "*.vsix"
if ($vsixFiles.Count -gt 0) {
    Write-Host "[OK] VSIX file found: $($vsixFiles[0].Name)" -ForegroundColor Green
} else {
    Write-Host "[INFO] No VSIX file found (this is OK if installed from marketplace)" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "==================================" -ForegroundColor Cyan
Write-Host "Configuration Check" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Please verify these settings in VS Code:" -ForegroundColor Yellow
Write-Host "1. Open VS Code Settings (Ctrl+,)" -ForegroundColor White
Write-Host "2. Search for 'CodeMuse'" -ForegroundColor White
Write-Host "3. Check these settings:" -ForegroundColor White
Write-Host ""
Write-Host "   - Gemini Api Key: AIzaSyAVwRIuUddeGw0LJHCNBwrV4RiJNFMIpI8" -ForegroundColor White
Write-Host "   - Model Name: gemini-2.5-flash" -ForegroundColor White
Write-Host "   - Learning Mode: Enabled" -ForegroundColor White
Write-Host "   - Offline Mode: Disabled" -ForegroundColor White
Write-Host ""

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "Next Steps" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. In VS Code, press Ctrl+Shift+P" -ForegroundColor White
Write-Host "2. Type: Developer: Reload Window" -ForegroundColor White
Write-Host "3. After reload, look for CodeMuse icon in left sidebar" -ForegroundColor White
Write-Host "4. Open a file, select some code, right-click" -ForegroundColor White
Write-Host "5. Look for CodeMuse options in context menu" -ForegroundColor White
Write-Host ""

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "Troubleshooting" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "If extension still doesn't work:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Check Output panel:" -ForegroundColor White
Write-Host "   - Press Ctrl+Shift+U" -ForegroundColor White
Write-Host "   - Select 'CodeMuse' from dropdown" -ForegroundColor White
Write-Host "   - Look for error messages" -ForegroundColor White
Write-Host ""
Write-Host "2. Check Developer Console:" -ForegroundColor White
Write-Host "   - Press Ctrl+Shift+I" -ForegroundColor White
Write-Host "   - Go to Console tab" -ForegroundColor White
Write-Host "   - Look for red errors" -ForegroundColor White
Write-Host ""
Write-Host "3. Rebuild extension:" -ForegroundColor White
Write-Host "   cd $extensionPath" -ForegroundColor Gray
Write-Host "   npm install" -ForegroundColor Gray
Write-Host "   npm run build" -ForegroundColor Gray
Write-Host ""

Write-Host "See TROUBLESHOOTING.md for detailed help" -ForegroundColor Cyan
Write-Host ""
