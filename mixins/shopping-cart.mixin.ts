import { Locator, Page } from "@playwright/test";
import { BasePage } from "../pages/base.page";
import { Ctor } from "../interfaces/ctor";

export interface ShoppingCart {
    viewCart(): void;
}
export function ShoppingCart<TBase extends Ctor<BasePage>>(Base: TBase) {
    return class extends Base implements ShoppingCart {
        private readonly shoppingCartButton: Locator;

        constructor(...args: any[]) {
            super(...args);

            const page = args[0] as Page;
            this.shoppingCartButton = page.getByTestId("cart-items-count");
        }

        async viewCart() {
            await this.shoppingCartButton.click();
        }
    };
}