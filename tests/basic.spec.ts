import { test, expect } from '@playwright/test';

test.describe('My First Test Set', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('Test 1 - Page title', async ({ page }) => {
        await expect(page).toHaveTitle(/The Internet/);
    });

    test('Test 2 - Navigation', async ({ page }) => {
        await page.getByRole('link', { name: 'Form Authentication' }).click();
        await expect(page).toHaveURL(/.*login/);
        await expect(page.getByRole('heading', { name: 'Login Page' })).toBeVisible();
    });

    test('Test 3 - Login', async ({ page }) => {
        await page.goto('/login');
        await page.getByLabel('Username').fill('tomsmith');
        await page.getByLabel('Password').fill('SuperSecretPassword!');
        await page.getByRole('button', { name: /login/i }).click();
        const flashMessage = page.locator('#flash');
        await expect(flashMessage).toBeVisible();
        await expect(flashMessage).toContainText('You logged into a secure area!');
    });

});

