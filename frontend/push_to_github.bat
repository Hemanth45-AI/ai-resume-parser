@echo off
echo Committing the new Global State Dashboard features...
git add .
git commit -m "feat: Connect parsed resumes to dashboard via global state and fix Gemini API issues"

echo Pushing to GitHub...
git push

echo Done!
pause
