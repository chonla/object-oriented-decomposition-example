import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { StorePage } from '../pages/store.page';
import { ShoppingCartPage } from '../pages/shopping-cart.page';

test('Example', async ({ page }) => {
  const homePage = new HomePage(page);
  const storePage = new StorePage(page);
  const shoppingCartPage = new ShoppingCartPage(page);

  await homePage.open();
  await homePage.loginWith('customer1', 'password');
  await storePage.selectItemBySKU("0000000004");
  await storePage.selectItemBySKU("0000000009");
  await storePage.viewCart();

  await expect(shoppingCartPage.cartItems).toHaveCount(2);
  await expect(shoppingCartPage.cartItems.nth(0).getByTestId("sku")).toHaveText("0000000004");
  await expect(shoppingCartPage.cartItems.nth(1).getByTestId("sku")).toHaveText("0000000009");
});
