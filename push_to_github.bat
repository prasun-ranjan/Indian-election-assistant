@echo off
echo Setting up Git repository...
git config --global user.email "coolxprasun@gmail.com"
git config --global user.name "Prasun"

git init
git add .
git commit -m "Initial commit: Indian Election Assistant fullstack app"

echo.
echo Connecting to GitHub...
git remote add origin https://github.com/prasun-ranjan/Indian-election-assistant.git
git branch -M main

echo.
echo Pushing code to GitHub...
git push -u origin main

echo.
echo Done!
pause
