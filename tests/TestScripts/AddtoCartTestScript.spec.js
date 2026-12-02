const { test, expect } = require('@playwright/test');

const { LoginAction } = require('../PageActions/LoginPageAction.spec.js');
const { AddtoCardAction } = require('../PageActions/AddtoCartAction.spec.js');

test.describe('SauceDemo End-to-End Purchase Tests', () => {

    test('Valid Login and Complete Purchase', async ({ page }) => {

        const loginActionRef = new LoginAction(page, expect);
        const productActionRef = new AddtoCardAction(page, expect);

        // Login
        await loginActionRef.launchbrowserandgotourl('https://www.saucedemo.com/');

        await loginActionRef.enterUsername('standard_user');
        await loginActionRef.enterPassword('secret_sauce');
        await loginActionRef.clickOnLoginButton();

        // Step 3: Add Product to Cart
        await productActionRef.clickAddToCartButton();
        // Step 4: Open Shopping Cart
        await productActionRef.clickShoppingCart();
        // Step 5: Checkout
        await productActionRef.clickCheckOutButton();
        // Step 6: Enter Customer Information
        await productActionRef.enterFirstName('abc');
        await productActionRef.enterLastName('pqr');
        await productActionRef.enterZipCode('123456');


        // Step 7: Verify Customer Information
        await productActionRef.verifyCustomerDetails();
        // Step 8: Continue
        await productActionRef.clickContinueButton();
        // Step 9: Finish Order
        await productActionRef.clickFinishButton();


        // Step 10: Verify Order Confirmation
        const confirmationMessage =
            await productActionRef.getConfirmationMessage();

        expect(confirmationMessage).toBe(
            'Thank you for your order!'
        );

        console.log("Order placed successfully");

    });

});