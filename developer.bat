@echo off
:menu
cls

echo ==========================================
echo        SISTANDAR KSB DEVELOPER
echo ==========================================
echo.
echo 1. Buka VS Code
echo 2. Deploy Apps Script
echo 3. Backup GitHub
echo 4. Update Project
echo 5. Buka Web App
echo 6. Buka Apps Script
echo 0. Keluar
echo.
set /p pilih=Pilih Menu :

if "%pilih%"=="1" call run.bat
if "%pilih%"=="2" call deploy.bat
if "%pilih%"=="3" call backup.bat
if "%pilih%"=="4" call update.bat
if "%pilih%"=="5" call browser.bat
if "%pilih%"=="6" call appscript.bat
if "%pilih%"=="0" exit

goto menu