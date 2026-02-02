**Playwright UI Automation Test Task**

This project contains basic UI tests for the [HerokuApp](https://the-internet.herokuapp.com) website, demonstrating proficiency in Playwright, TypeScript, and automated testing best practices.

**Features**
* **Project Structure**: Organized using `test.describe` and `beforeEach` hooks.
* **Locators**: Semantic locators (`getByRole`, `getByLabel`) are used instead of fragile CSS/XPath.
* **Stability**: No hardcoded waits (`waitForTimeout`). Only web-first assertions.
* **Artifacts**: Configured to capture screenshots and videos on test failure.

**Prerequisites**
* Before running the tests, ensure you have [Node.js](https://nodejs.org/) installed. Also make sure that you have Google Chrome browser.

**Installation**
1. Clone the repository
2. Navigate to the project folder:
   ```bash
   cd pw-test-task-1
3. Install dependencies:
   ```bash
   npm install
4. Run tests:
   ```bash
   npx playwright test