import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get productName(): Locator {
    return this.page.locator('h1.h1, h1[itemprop="name"]').first();
  }

  get productPrice(): Locator {
    return this.page.locator('.current-price span[itemprop="price"], .price').first();
  }

  get productDescription(): Locator {
    return this.page.locator('#description, .product-description').first();
  }

  get productImage(): Locator {
    return this.page.locator('.images-container img, .product-cover img').first();
  }

  get addToCartButton(): Locator {
    return this.page.locator('.add-to-cart, button[data-button-action="add-to-cart"]').first();
  }

  get quantityInput(): Locator {
    return this.page.locator('input[name="qty"], input.product-quantity').first();
  }

  get quantityIncrement(): Locator {
    return this.page.locator('.product-quantity .input-group-btn button[data-field-qty], .qty .bootstrap-touchspin-up').first();
  }

  get addToCartModal(): Locator {
    return this.page.locator('#blockcart-modal, .modal.show').first();
  }

  get continueShopping(): Locator {
    return this.page.locator('[data-dismiss="modal"], .modal .btn').filter({ hasText: /continue/i }).first();
  }

  async addToCart() {
    await this.addToCartButton.click();
    // Wait for modal or cart update
    await this.page.waitForTimeout(1500);
  }

  async incrementQuantity(times = 1) {
    for (let i = 0; i < times; i++) {
      await this.quantityIncrement.click();
      await this.page.waitForTimeout(300);
    }
  }

  async getQuantityValue(): Promise<string> {
    return (await this.quantityInput.inputValue()) ?? '1';
  }
}
