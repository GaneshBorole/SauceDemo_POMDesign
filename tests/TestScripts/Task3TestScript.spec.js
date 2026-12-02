
const { test, expect } = require('@playwright/test');

test('Handle New Tab using Promise.all()', async ({ page, context }) => {

    // Step 1: Navigate to the application
    await page.goto('https://the-internet.herokuapp.com/windows');

    // Step 2: Wait for the new tab and click simultaneously
    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page.locator('text=Click Here').click()
    ]);

    // Step 3: Wait for the new tab to load
    await newPage.waitForLoadState();

    // Step 4: Extract the heading
    const heading = await newPage.locator('h3').textContent();

    // Step 5: Print the heading
    console.log('New Tab Heading:', heading);

    // Step 6: Verify the heading
    await expect(newPage.locator('h3')).toHaveText('New Window');

});
