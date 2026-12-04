@echo off
setlocal
pushd "%~dp0" || exit /b 1

where.exe npm.cmd >nul 2>&1
if errorlevel 1 (
    echo Node.js and npm are required to start the tutorial.
    goto failed
)

if not exist "node_modules\.bin\vitepress.cmd" (
    call npm.cmd ci || goto failed
)

call npm.cmd run dev -- --host 127.0.0.1 --open /nai/basic.html || goto failed
popd
exit /b 0

:failed
echo Could not start the tutorial. See the output above.
popd
pause
exit /b 1
