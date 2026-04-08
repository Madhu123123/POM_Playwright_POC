#!/usr/bin/env bash

# Playwright Test Runner Script for Parallel Execution
# This script provides options to run tests in various modes

set -e

case "${1}" in
  "all")
    echo "Running all tests with 4 parallel workers..."
    npx playwright test --workers=4
    ;;
  "regression")
    echo "Running regression tests with 4 parallel workers..."
    npx playwright test --workers=4 --grep @regression
    ;;
  "smoke")
    echo "Running smoke tests with 4 parallel workers..."
    npx playwright test --workers=4 --grep @smoke
    ;;
  "login")
    echo "Running login feature tests with 4 parallel workers..."
    npx playwright test --workers=4 --grep @login-feature
    ;;
  "debug")
    echo "Running tests in debug mode..."
    npx playwright test --debug --workers=1
    ;;
  "serial")
    echo "Running all tests serially (no parallel)..."
    npx playwright test --workers=1
    ;;
  "report")
    echo "Generating Allure report..."
    allure generate allure-results -o allure-report --clean && allure open allure-report
    ;;
  *)
    echo "Usage: $0 {all|regression|smoke|login|debug|serial|report}"
    echo ""
    echo "Options:"
    echo "  all        - Run all tests with parallel execution"
    echo "  regression - Run regression tests @regression"
    echo "  smoke      - Run smoke tests @smoke"
    echo "  login      - Run login feature tests @login-feature"
    echo "  debug      - Run tests in debug mode (serial)"
    echo "  serial     - Run all tests serially without parallelization"
    echo "  report     - Generate and open Allure report"
    exit 1
    ;;
esac
