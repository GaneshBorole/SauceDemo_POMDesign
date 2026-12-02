
const { test, expect } = require('@playwright/test');

test('Web First Assertions', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    // Verify username field is visible
    await expect(page.locator('#user-name')).toBeVisible();

    // Verify password field is visible
    await expect(page.locator('#password')).toBeVisible();

    // Verify login button is enabled
    await expect(page.locator('#login-button')).toBeEnabled();

    // Enter credentials
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');

    // Verify entered username
    await expect(page.locator('#user-name'))
        .toHaveValue('standard_user');

    // Click login
    await page.locator('#login-button').click();

    // Verify successful login
    await expect(page).toHaveURL(/inventory.html/);

    // Verify page heading
    await expect(page.locator('.title'))
        .toHaveText('Products');

});
