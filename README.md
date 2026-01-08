# OrangeHRM Playwright Tests

## Tech Stack
- Playwright
- TypeScript
- Node.js

## Installation
```bash
npm install
npx playwright install

# Run all tests
npx playwright test

#Run a specific test file
npx playwright test tests/add-employee.spec.ts
npx playwright test tests/edit-employee.spec.ts

#Run a specific test by name
npx playwright test -g "Create new employee"
npx playwright test -g "Edit employee middle name"

#Run tests in headed mode (with browser UI)
npx playwright test --headed

npx playwright test tests/edit-employee.spec.ts --headed
#Run tests in debug mode
npx playwright test --debug# OracleHRM
