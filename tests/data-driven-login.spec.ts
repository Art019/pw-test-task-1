import { test, expect, Page } from '@playwright/test';

const loginDatasets = [
    {
        scenario: 'Valid credentials',
        username: 'tomsmith',
        password: 'SuperSecretPassword!',
        expectedMessage: 'You logged into a secure area!',
        shouldLogin: true
    },
    {
        scenario: 'Invalid username',
        username: 'wrongUser',
        password: 'SuperSecretPassword!',
        expectedMessage: 'Your username is invalid!',
        shouldLogin: false
    },
    {
        scenario: 'Invalid password',
        username: 'tomsmith',
        password: 'wrongPassword',
        expectedMessage: 'Your password is invalid!',
        shouldLogin: false
    },
    {
        scenario: 'Empty fields',
        username: '',
        password: '',
        expectedMessage: 'Your username is invalid!',
        shouldLogin: false
    }
];

async function loginHelper(page: Page, user: string, pass: string) {
    await page.getByLabel('Username').fill(user);
    await page.getByLabel('Password').fill(pass);
    await page.getByRole('button', { name: /login/i }).click();
}

test.describe('Task 2: Data-Driven Login Tests', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/login');
    });

    for (const data of loginDatasets) {
        test(`Login test: ${data.scenario}`, async ({ page }) => {
            await loginHelper(page, data.username, data.password);
            const flashMessage = page.locator('#flash');
            await expect(flashMessage).toBeVisible();
            await expect(flashMessage).toContainText(data.expectedMessage);
            if (data.shouldLogin) {
                await expect(page).toHaveURL(/.*secure/);
            } else {
                await expect(page).toHaveURL(/.*login/);
            }
        });
    }
});