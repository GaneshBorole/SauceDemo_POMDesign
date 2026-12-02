
import { AddtoCartObject } from "../PageObjects/AddtoCartObject.spec.js";

export class AddtoCardAction extends AddtoCartObject {

    /**
     * @param {import('@playwright/test').Page} page
     * @param {typeof import('@playwright/test').expect} expect
     */

    constructor(page, expect) {
        super(page, expect);
    }

    // Add product to cart
    async clickAddToCartButton() {
        await this.AddtoCartButton.click();
        console.log("Product added to cart successfully");
    }

    // Open shopping cart
    async clickShoppingCart() {
        await this.shoppingCart.click();
        console.log("Shopping cart opened successfully");
    }

    // Click Checkout
    async clickCheckOutButton() {
        await this.checkOutButton.click();
        console.log("Checkout button clicked successfully");
    }

    // Enter First Name
    async enterFirstName(firstname) {
        await this.firstName.fill(firstname);
        console.log("First Name entered:", firstname);
    }

    // Enter Last Name
    async enterLastName(lastname) {
        await this.lastName.fill(lastname);
        console.log("Last Name entered:", lastname);
    }

    // Enter Zip Code
    async enterZipCode(zipCode) {
        await this.ZipCode.fill(zipCode);
        console.log("Zip Code entered:", zipCode);
    }

    // Verify Customer Details
    async verifyCustomerDetails() {

        await this.expect(this.firstName).toHaveValue("abc");
        await this.expect(this.lastName).toHaveValue("pqr");
        await this.expect(this.ZipCode).toHaveValue("123456");
    }

    // Click Continue
    async clickContinueButton() {
        await this.ContinueButton.click();
    }

    // Click Finish
    async clickFinishButton() {

        await this.finishObj.waitFor({
            state: 'visible',
            timeout: 10000
        });

        await this.finishObj.click();

    }

    // Get Order Confirmation Message
    async getConfirmationMessage() {

        await this.Confirmation.waitFor({
            state: 'visible'
        });

        const message = await this.Confirmation.textContent();

        return message.trim();
    }
}
