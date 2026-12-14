@echo off
chcp 65001 >nul
setlocal EnableExtensions
cd /d "%~dp0"

REM 首次或依赖损坏时自动配置；成功后跳过
call "%~dp0setup.bat"
if errorlevel 1 (
  echo.
  echo 配置未完成，无法启动。可手动运行 setup.bat 或 setup.bat --force
  pause
  exit /b 1
)

call npm start
if errorlevel 1 (
  echo.
  echo [错误] 单词记忆纸启动失败，请检查上方信息。
  pause
  exit /b 1
)

exit /b 0
