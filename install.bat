@echo off
cd /d "%~dp0"
echo Installing dependencies...
call npm install
echo.
echo Installation complete!
echo.
echo To start the server, run: npm run dev
pause
