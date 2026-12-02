
const { test, expect } = require('@playwright/test');
const XLSX = require('xlsx');
const path = require('path');

const filePath = path.join(__dirname, '../../testdata/LoginData.xlsx');

const workbook = XLSX.readFile(filePath);

const worksheet = workbook.Sheets['Sheet1'];

const testData = XLSX.utils.sheet_to_json(worksheet);

for (const user of testData) {

    test(`Login test for ${user.username}`, async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');

        // XPath locators
        await page.locator("//input[@id='user-name']").fill(user.username);

        await page.locator("//input[@id='password']").fill(user.password);

        await page.locator("//input[@id='login-button']").click();

        // Verify successful login
        await expect(page).toHaveURL(/inventory.html/);

        console.log(`Login successful: ${user.username}`);

    });

}
