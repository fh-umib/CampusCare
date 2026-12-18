@echo off
setlocal
rem Type check, lint and build of the website. Works inside the Codex sandbox.
rem "npm run build" does not: esbuild tries to list the user folder, which is blocked.
cd /d "%~dp0..\site\frontend" || exit /b 1
call npx --no-install tsc -b || exit /b 1
call npx --no-install eslint . || exit /b 1
call npx --no-install vite build --configLoader runner || exit /b 1
echo SITE BUILD OK
