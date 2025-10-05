# Script para crear acceso directo de Axyoma IDE en el escritorio

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Crear Acceso Directo - Axyoma IDE" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Obtener la ruta del escritorio
$Desktop = [Environment]::GetFolderPath("Desktop")
$ScriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
$BatFile = Join-Path $ScriptPath "Iniciar-Axyoma.bat"

# Crear el acceso directo
$WshShell = New-Object -ComObject WScript.Shell
$Shortcut = $WshShell.CreateShortcut("$Desktop\Axyoma IDE.lnk")
$Shortcut.TargetPath = $BatFile
$Shortcut.WorkingDirectory = $ScriptPath
$Shortcut.Description = "Axyoma - Editor de Código"
$Shortcut.IconLocation = Join-Path $ScriptPath "assets\axyoma-logo.png"  # Icono personalizado
$Shortcut.Save()

Write-Host "✓ Acceso directo creado en el escritorio!" -ForegroundColor Green
Write-Host ""
Write-Host "Ahora puedes:" -ForegroundColor Yellow
Write-Host "  1. Hacer doble clic en 'Axyoma IDE' en tu escritorio" -ForegroundColor White
Write-Host "  2. O ejecutar 'Iniciar-Axyoma.bat' desde esta carpeta" -ForegroundColor White
Write-Host ""

pause
