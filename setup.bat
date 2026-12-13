@echo off
chcp 65001 >nul
setlocal EnableExtensions
cd /d "%~dp0"

set "MARKER=%~dp0.setup-ok"
set "ELECTRON=%~dp0node_modules\electron\dist\electron.exe"
set "FORCE=%~1"

if /I "%FORCE%"=="--force" goto :do_setup

if exist "%MARKER%" if exist "%ELECTRON%" (
  exit /b 0
)

if exist "%MARKER%" if not exist "%ELECTRON%" (
  echo [配置] 检测到依赖缺失，将重新配置…
  del /f /q "%MARKER%" >nul 2>&1
)

:do_setup
echo ========================================
echo   单词记忆纸 · 一键配置
echo ========================================
echo.

where node >nul 2>&1
if errorlevel 1 (
  echo [错误] 未找到 Node.js。
  echo 请先安装 Node.js LTS：https://nodejs.org/
  echo 安装完成后重新双击「启动单词记忆纸.bat」。
  exit /b 1
)

where npm >nul 2>&1
if errorlevel 1 (
  echo [错误] 未找到 npm（通常随 Node.js 一起安装）。
  echo 请重装 Node.js 后重试。
  exit /b 1
)

echo [1/2] 安装依赖（首次可能需要几分钟）…
call npm install
if errorlevel 1 (
  echo.
  echo [错误] npm install 失败。请检查网络后重试，或运行：setup.bat --force
  if exist "%MARKER%" del /f /q "%MARKER%" >nul 2>&1
  exit /b 1
)

if not exist "%ELECTRON%" (
  echo.
  echo [错误] 未找到 Electron 可执行文件：
  echo   %ELECTRON%
  echo 请运行：setup.bat --force
  if exist "%MARKER%" del /f /q "%MARKER%" >nul 2>&1
  exit /b 1
)

if not exist "%~dp0data" mkdir "%~dp0data" >nul 2>&1

> "%MARKER%" (
  echo setup=ok
  echo time=%DATE% %TIME%
  echo electron=node_modules\electron\dist\electron.exe
)

echo.
echo [2/2] 配置完成。之后启动将自动跳过本步骤。
echo       数据目录: data\words.json  (可随整个文件夹复制带走)
echo.
exit /b 0
