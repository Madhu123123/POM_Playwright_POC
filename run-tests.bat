@echo off
REM Playwright Test Runner Script for Parallel Execution (Windows)
REM This script provides options to run tests in various modes

setlocal enabledelayedexpansion

if "%1"=="all" (
    echo Running all tests with 4 parallel workers...
    npx playwright test --workers=4
) else if "%1"=="regression" (
    echo Running regression tests with 4 parallel workers...
    npx playwright test --workers=4 --grep @regression
) else if "%1"=="smoke" (
    echo Running smoke tests with 4 parallel workers...
    npx playwright test --workers=4 --grep @smoke
) else if "%1"=="login" (
    echo Running login feature tests with 4 parallel workers...
    npx playwright test --workers=4 --grep @login-feature
) else if "%1"=="debug" (
    echo Running tests in debug mode...
    npx playwright test --debug --workers=1
) else if "%1"=="serial" (
    echo Running all tests serially (no parallel)...
    npx playwright test --workers=1
) else if "%1"=="report" (
    echo Generating Allure report...
    allure generate allure-results -o allure-report --clean
    allure open allure-report
) else (
    echo Usage: %0 [all^|regression^|smoke^|login^|debug^|serial^|report]
    echo.
    echo Options:
    echo   all        - Run all tests with parallel execution
    echo   regression - Run regression tests @regression
    echo   smoke      - Run smoke tests @smoke
    echo   login      - Run login feature tests @login-feature
    echo   debug      - Run tests in debug mode (serial)
    echo   serial     - Run all tests serially without parallelization
    echo   report     - Generate and open Allure report
    exit /b 1
)
