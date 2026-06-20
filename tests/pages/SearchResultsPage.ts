import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class SearchResultsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get productCards(): Locator {
    return this.page.locator('.products article, .product-miniature');
  }

  get productNames(): Locator {
    return this.page.locator('.product-title a, .product-miniature .product-title a');
  }

  get noResultsMessage(): Locator {
    return this.page.locator('.alert-warning, #js-product-list-top p').filter({ hasText: /no results|no product/i });
  }

  get resultsCount(): Locator {
    return this.page.locator('.total-products, #js-product-list-header .total-products').first();
  }

  async getFirstProductName(): Promise<string> {
    return (await this.productNames.first().textContent()) ?? '';
  }

  async clickFirstProduct() {
    await this.productCards.first().locator('a.product-thumbnail, .product-title a').first().click();
  }

  async getProductCount(): Promise<number> {
    return this.productCards.count();
  }
}
