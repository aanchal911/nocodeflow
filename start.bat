@echo off
echo Installing dependencies...
cd frontend
call npm install
echo Starting React development server...
call npm start
pause