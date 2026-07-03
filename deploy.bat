@echo off
title SISTANDAR KSB DEPLOY

cd /d E:\PROJECT\SISTANDAR-KSB

cls

echo ==========================================
echo        SISTANDAR KSB DEPLOY
echo ==========================================
echo.

echo [1/4] Push ke Apps Script...
clasp push

if errorlevel 1 goto error

echo.
echo [2/4] Git Add...
git add .

echo.
echo [3/4] Git Commit...
git commit -m "Auto Update"

echo.
echo [4/4] Git Push...
git push

echo.
echo ==========================================
echo        DEPLOY BERHASIL
echo ==========================================
pause
exit

:error

echo.
echo ==========================================
echo DEPLOY GAGAL
echo ==========================================
pause