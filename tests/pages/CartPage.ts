import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get cartItems(): Locator {
    return this.page.locator('.cart-item, .cart-overview .cart-item');
  }

  get cartItemNames(): Locator {
    return this.page.locator('.cart-item .product-name a, .cart-item .product-line-info a');
  }

  get cartItemPrices(): Locator {
    return this.page.locator('.cart-item .price, .cart-item .product-price');
  }

  get cartTotal(): Locator {
    return this.page.locator('.cart-total .value, .order-total .value').first();
  }

  get emptyCartMessage(): Locator {
    return this.page.locator('.cart-empty, .no-items').first();
  }

  get removeItemButtons(): Locator {
    return this.page.locator('.remove-from-cart, .cart-item .remove-from-cart');
  }

  get proceedToCheckoutButton(): Locator {
    return this.page.locator('.checkout a, a[href*="checkout"], .btn-primary').filter({ hasText: /proceed|checkout/i }).first();
  }

  async goto() {
    await this.navigate('/en/cart');
  }

  async removeFirstItem() {
    await this.removeItemButtons.first().click();
    await this.page.waitForTimeout(1500);
  }

  async getCartItemCount(): Promise<number> {
    return this.cartItems.count();
  }

  async proceedToCheckout() {
    await this.proceedToCheckoutButton.click();
  }
}
