@echo off
echo Initializing Git repository...
git init

echo Adding all files...
git add .

echo Committing code...
git commit -m "Initial commit: AI Resume Parser with Gemini"

echo Setting branch to main...
git branch -M main

echo Adding remote repository...
git remote add origin https://github.com/Hemanth45-AI/ai-resume-parser.git

echo ----------------------------------------------------
echo Pushing to GitHub...
echo Note: If this fails with "repository not found", it means you need to go to GitHub.com and create a new empty repository named "ai-resume-parser" first!
echo ----------------------------------------------------
git push -u origin main

pause
