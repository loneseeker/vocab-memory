'use strict';

/**
 * 尽力抓取 Electron「单词记忆纸」窗口截图到 docs/screenshots/main.png。
 * 需先 npm start；失败时请手动截图。
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const outDir = path.join(__dirname, '..', 'docs', 'screenshots');
const outFile = path.join(outDir, 'main.png');

fs.mkdirSync(outDir, { recursive: true });

const ps = `
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
Add-Type @"
using System;
using System.Runtime.InteropServices;
public class WinCap {
  [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr hWnd, out RECT lpRect);
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr hWnd);
  [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);
  [DllImport("user32.dll")] public static extern bool PrintWindow(IntPtr hwnd, IntPtr hdcBlt, uint nFlags);
  public struct RECT { public int Left; public int Top; public int Right; public int Bottom; }
}
"@

$candidates = Get-Process -Name electron -ErrorAction SilentlyContinue |
  Where-Object { $_.MainWindowHandle -ne [IntPtr]::Zero -and $_.MainWindowTitle }

if (-not $candidates) {
  Write-Error '未找到 electron 主窗口，请先 npm start'
  exit 2
}

$p = $candidates | Sort-Object Id | Select-Object -First 1
$hwnd = $p.MainWindowHandle
[void][WinCap]::ShowWindow($hwnd, 9)
[void][WinCap]::SetForegroundWindow($hwnd)
Start-Sleep -Milliseconds 500

$r = New-Object WinCap+RECT
if (-not [WinCap]::GetWindowRect($hwnd, [ref]$r)) {
  Write-Error 'GetWindowRect 失败'
  exit 3
}

$w = [Math]::Max(100, $r.Right - $r.Left)
$h = [Math]::Max(100, $r.Bottom - $r.Top)
$bmp = New-Object System.Drawing.Bitmap $w, $h
$g = [System.Drawing.Graphics]::FromImage($bmp)
$hdc = $g.GetHdc()
$ok = [WinCap]::PrintWindow($hwnd, $hdc, 2) # PW_RENDERFULLCONTENT
$g.ReleaseHdc($hdc)
if (-not $ok) {
  $g.CopyFromScreen($r.Left, $r.Top, 0, 0, (New-Object System.Drawing.Size $w, $h))
}
$g.Dispose()
$out = '${outFile.replace(/\\/g, '\\\\')}'
$bmp.Save($out, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()
Write-Output ("saved " + $out)
`;

const tmp = path.join(outDir, '_capture.ps1');
try {
  fs.writeFileSync(tmp, `\uFEFF${ps}`, 'utf8');
  execFileSync('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', tmp], {
    stdio: 'inherit',
  });
  if (!fs.existsSync(outFile)) process.exit(1);
  console.log('ok', outFile, fs.statSync(outFile).size);
} catch (err) {
  console.error('自动截图失败，请手动保存到 docs/screenshots/main.png');
  console.error(String(err && err.message ? err.message : err));
  process.exit(1);
} finally {
  try {
    fs.unlinkSync(tmp);
  } catch {
    /* ignore */
  }
}
