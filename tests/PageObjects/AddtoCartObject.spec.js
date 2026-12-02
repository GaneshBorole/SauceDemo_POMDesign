
import { BaseClass } from "../BaseLibrary/BaseClass.spec";

export class AddtoCartObject extends BaseClass {

    /**
     * @param {import('playwright').Page} page
     * @param {typeof import('@playwright/test').expect} expect
     */

    constructor(page, expect) {
        super(page, expect);

        this.AddtoCartButton = this.page.locator("//button[@name='add-to-cart-sauce-labs-backpack']");
        this.shoppingCart = this.page.locator("//a[@class='shopping_cart_link']");
        this.checkOutButton = this.page.locator("//button[text()='Checkout']");

        // Customer Information
        this.firstName = this.page.locator("//input[@id='first-name']");
        this.lastName = this.page.locator("//input[@id='last-name']");
        this.ZipCode = this.page.locator("//input[@id='postal-code']");

        this.ContinueButton = this.page.locator("//input[@name='continue']");

        // Checkout Overview
        this.finishObj = this.page.locator("//button[@data-test='finish']");

        // Order Confirmation
        this.Confirmation = this.page.locator("//h2[@class='complete-header']");

        //product sort container
        this.ProductSortContainer=this.page.locator("//select[@class='product_sort_container']");

        //Open Menu
        this.OpenMenuBar=this.page.locator("//button[text()='Open Menu']");
    }
}
