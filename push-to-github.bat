@echo off
echo ========================================================
echo Uploading Portfolio to GitHub bimonugrahaa12
echo ========================================================

git branch -M main
git remote remove origin 2>nul
git remote add origin https://github.com/bimonugrahaa12/portfolio-fauzi-bimo.git

echo Pastikan Anda sudah membuat repository 'portfolio-fauzi-bimo' di https://github.com/new
echo Mendorong commit ke origin main...
git push -u origin main

echo Selesai!
pause
