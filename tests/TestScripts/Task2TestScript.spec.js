
const { test, expect } = require('@playwright/test');

test('Handle Dynamic Loading Element', async ({ page }) => {

    // Step 1: Navigate to the application
    await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');

    // Step 2: Click the Start button
    await page.locator('#start button').click();

    // Step 3: Locate the dynamic text
    const helloWorld = page.locator('#finish h4');

    // Step 4: Wait until the text becomes visible
    await expect(helloWorld).toBeVisible({ timeout: 15000 });

    // Step 5: Extract the text
    const actualText = await helloWorld.textContent();

    // Step 6: Print the text
    console.log('Displayed Text:', actualText);

    // Step 7: Verify the text
    await expect(helloWorld).toHaveText('Hello World!');

});
