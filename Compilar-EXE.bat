@echo off
setlocal enabledelayedexpansion

:: Verificar privilegios de administrador
net session >nul 2>&1
if %errorLevel% neq 0 (
    echo.
    echo ========================================
    echo   SE REQUIEREN PRIVILEGIOS DE ADMIN
    echo ========================================
    echo.
    echo Este script necesita ejecutarse como Administrador.
    echo.
    echo Solucion:
    echo 1. Clic derecho en "Compilar-EXE.bat"
    echo 2. Selecciona "Ejecutar como administrador"
    echo.
    pause
    exit /b 1
)

title Compilar Axyoma IDE Portable
cls
echo.
echo ========================================
echo    COMPILANDO AXYOMA IDE PORTABLE
echo ========================================
echo.
echo Este proceso puede tardar 5-10 minutos...
echo.

cd /d "%~dp0"

echo [1/4] Limpiando cache...
rd /s /q "%LOCALAPPDATA%\electron-builder\Cache" 2>nul
rd /s /q "dist" 2>nul

echo [2/4] Verificando dependencias...
if not exist "node_modules" (
    echo Instalando dependencias...
    call npm install
)

echo [3/4] Compilando ejecutable...
echo.
call npm run build:win

if %ERRORLEVEL% equ 0 (
    echo.
    echo ========================================
    echo   COMPILACION EXITOSA!
    echo ========================================
    echo.
    echo El ejecutable portable esta en:
    echo %cd%\dist\Axyoma-Portable.exe
    echo.
    echo Caracteristicas:
    echo  - Icono con logo personalizado
    echo  - No requiere instalacion
    echo  - Portable ^(se puede copiar a USB^)
    echo  - Tamano: ~150-200 MB
    echo.

    if exist "dist\Axyoma-Portable.exe" (
        echo [4/4] Abriendo carpeta...
        start explorer /select,"%cd%\dist\Axyoma-Portable.exe"
    )
) else (
    echo.
    echo ========================================
    echo   ERROR EN LA COMPILACION
    echo ========================================
    echo.
    echo Codigo de error: %ERRORLEVEL%
    echo.
    echo Posibles soluciones:
    echo 1. Ejecuta este script como Administrador
    echo 2. Instala las dependencias: npm install
    echo 3. Limpia node_modules y reinstala:
    echo    rd /s /q node_modules
    echo    npm install
    echo.
)

echo.
pause
