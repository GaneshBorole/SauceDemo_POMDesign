
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const testDataPath = path.join(__dirname, '../../testdata/data.json');

const testData = JSON.parse(
    fs.readFileSync(testDataPath, 'utf-8')
);

for (const user of testData) {

    test(`Login with user: ${user.username}`, async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');

        await page.fill(("//input[@id='user-name']"), user.username);
        await page.waitForTimeout(2000);

        await page.fill(("//input[@id='password']"), user.password);
        await page.waitForTimeout(20000);

        await page.click("//input[@id='login-button']");
        await page.waitForTimeout(2000);

        console.log(`Login attempted for: ${user.username}`);

    });

}
