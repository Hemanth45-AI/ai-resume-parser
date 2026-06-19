@echo off
echo Moving generate-questions to correct folder...
move src\app\api\evaluate-answer\generate-questions src\app\api\generate-questions

echo Installing missing packages (this will fix the red dots!)...
call npm install

echo Done! The red dots should disappear in a few seconds.
pause
