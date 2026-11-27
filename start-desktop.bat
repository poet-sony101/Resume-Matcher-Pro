@echo off
title Resume Matcher Pro - Desktop Edition
echo ========================================================
echo   Resume Matcher Pro - Desktop Edition
echo   Reverse Engineering ATS Algorithms Locally
echo ========================================================
echo.
echo Starting local ATS engine and application server...
echo.

cd /d "%~dp0server"

:: Check if node_modules exists in server, if not run install
if not exist "node_modules\" (
    echo Installing server packages...
    call npm install
)

:: Check if client dist exists, if not build it
if not exist "..\client\dist\" (
    echo Building frontend interface...
    cd /d "%~dp0client"
    call npm install
    call npm run build
    cd /d "%~dp0server"
)

:: Launch browser in background after 1.5 seconds
start "" cmd /c "timeout /t 2 /nobreak >nul && start http://localhost:5000"

:: Start Node.js server
node index.js
pause
