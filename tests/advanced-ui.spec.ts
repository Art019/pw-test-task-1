import { test, expect } from '@playwright/test';

test.describe('Task 2: Advanced UI Interactions', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('Checkboxes: Verify checking and unchecking behavior', async ({ page }) => {
        await page.getByRole('link', { name: 'Checkboxes' }).click();
        const checkbox1 = page.getByRole('checkbox').nth(0);
        const checkbox2 = page.getByRole('checkbox').nth(1);
        await checkbox1.check();
        await expect(checkbox1).toBeChecked();
        await checkbox2.uncheck();
        await expect(checkbox2).not.toBeChecked();
    });

    test('Dropdowns: Select options and assert the selection', async ({ page }) => {
        await page.getByRole('link', { name: 'Dropdown' }).click();
        const dropdown = page.locator('#dropdown');
        await dropdown.selectOption('1');
        await expect(dropdown).toHaveValue('1');
        await dropdown.selectOption({ label: 'Option 2' });
        await expect(dropdown.locator('option:checked')).toHaveText('Option 2');
    });

    test('Modals: Open, accept and verify visibility', async ({ page }) => {
        await page.getByRole('link', { name: 'JavaScript Alerts' }).click();
        page.once('dialog', async dialog => {
            expect(dialog.message()).toBe('I am a JS Confirm');
            await dialog.accept();
        });

        await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
        await expect(page.locator('#result')).toHaveText('You clicked: Ok');
    });

    test('File Upload: Upload a file and verify success', async ({ page }) => {
        await page.getByRole('link', { name: 'File Upload' }).click();
        const fakeFile = {
            name: 'test-upload.txt',
            mimeType: 'text/plain',
            buffer: Buffer.from('This is a test file content for Playwright upload.')
        };

        await page.locator('#file-upload').setInputFiles(fakeFile);
        await page.locator('#file-submit').click();
        await expect(page.locator('h3')).toHaveText('File Uploaded!');
        await expect(page.locator('#uploaded-files')).toContainText('test-upload.txt');
    });

    test('File Download: Download a file and verify content/name', async ({ page }) => {
        await page.getByRole('link', { name: 'File Download', exact: true}).click();
        const downloadPromise = page.waitForEvent('download');
        await page.locator('.example a').first().click();
        const download = await downloadPromise;
        expect(download.suggestedFilename()).toBeTruthy();
        await download.saveAs('./downloads/' + download.suggestedFilename());
    });
});