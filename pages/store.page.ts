import { BasePage } from "./base.page";
import { Has } from "../decorators/has.decorator";
import { ShoppingCart } from "../mixins/shopping-cart.mixin";
import { Page } from "@playwright/test";
import { ProductItem } from "../components/product-item";

// Composition with Mixins
@Has(ShoppingCart)
export class StorePage extends BasePage {
    constructor(page: Page) {
        super(page, '/store.html');
    }

    async selectItemBySKU(productSKU: string) {
        // Aggregation with Component
        const productItem = new ProductItem(this.page.getByTestId('product-item').filter({ has: this.page.getByTestId('sku').filter({ hasText: productSKU }) }));
        await productItem.addToCart();
    }
}
export interface StorePage extends ShoppingCart { }
