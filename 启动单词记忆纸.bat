@echo off
chcp 65001 >nul
setlocal EnableExtensions
cd /d "%~dp0"

set "MARKER=%~dp0.setup-ok"
set "ELECTRON=%~dp0node_modules\electron\dist\electron.exe"

REM 首次或依赖损坏时自动配置；成功后跳过
call "%~dp0setup.bat"
if errorlevel 1 (
  echo.
  echo 配置未完成，无法启动。可手动运行 setup.bat 或 setup.bat --force
  pause
  exit /b 1
)

if not exist "%ELECTRON%" (
  echo [错误] Electron 仍不可用，正在强制重新配置…
  call "%~dp0setup.bat" --force
  if errorlevel 1 (
    pause
    exit /b 1
  )
)

start "" "%ELECTRON%" .
exit /b 0
