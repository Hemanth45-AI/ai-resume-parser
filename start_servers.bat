@echo off
echo ==============================================
echo   Starting AI Resume Parser Platform
echo ==============================================
echo.

echo Starting the Python Backend Server...
start "Backend API Server" cmd /k "cd backend && pip install -r requirements.txt && python -m uvicorn main:app --reload"

echo Starting the Next.js Frontend Server...
start "Frontend Web Server" cmd /k "cd frontend && npm run dev"

echo.
echo Both servers are starting up! 
echo Two new terminal windows have been opened.
echo.
echo Wait about 10 seconds for them to load, then open your browser and go to:
echo http://localhost:3000
echo.
pause
