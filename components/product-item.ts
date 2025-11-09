import { Locator } from "@playwright/test";

export class ProductItem {
    private item: Locator;

    readonly addToCartButton: Locator;

    constructor(container: Locator) {
        this.item = container;
        this.addToCartButton = this.item.getByTestId('add-to-cart-button');
    }

    async addToCart(): Promise<void> {
        await this.addToCartButton.click();
    }
}