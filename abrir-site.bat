@echo off
REM Serve esta pasta num servidor local e abre o navegador.
cd /d "%~dp0"
where py >nul 2>nul
if %errorlevel%==0 (
    py -3 abrir-site.py
) else (
    python abrir-site.py
)
pause
