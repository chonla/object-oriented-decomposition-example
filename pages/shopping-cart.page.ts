import { BasePage } from "./base.page.ts";
import { Has } from "../decorators/has.decorator.ts";
import { ShoppingCart } from "../mixins/shopping-cart.mixin.ts";
import { Locator, Page } from "@playwright/test";

@Has(ShoppingCart)
export class ShoppingCartPage extends BasePage {
    readonly cartItems: Locator;

    constructor(page: Page) {
        super(page, '/cart.html');

        this.cartItems = page.getByTestId("cart-items-container").getByTestId('cart-item');
    }
}
export interface ShoppingCartPage extends ShoppingCart { }