@echo off
chcp 65001 >nul
echo ========================================================
echo Building CSS & Pushing AppPang to GitHub (Auto-Deploy Vercel)
echo ========================================================
call npm run build
if errorlevel 1 (
  echo Build failed!
  pause
  exit /b 1
)
set /p msg="Commit message (Enter = update apppang): "
if "%msg%"=="" set msg=update: apppang website
git add .
git commit -m "%msg%"
git push -u origin main
echo.
pause
