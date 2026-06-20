import { Page, Locator } from '@playwright/test';

export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigate(path: string) {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  async getTitle(): Promise<string> {
    return this.page.title();
  }

  // Header elements shared across all pages
  get searchInput(): Locator {
    return this.page.locator('input[name="s"]');
  }

  get searchButton(): Locator {
    return this.page.locator('button[type="submit"]').filter({ hasText: '' }).first();
  }

  get cartLink(): Locator {
    return this.page.locator('.cart-preview, .blockcart, [data-link-action="add-to-cart"]').first();
  }

  get cartCount(): Locator {
    return this.page.locator('.cart-products-count, .cart-preview .cart-products-count').first();
  }

  get userInfoLink(): Locator {
    return this.page.locator('.user-info a, #_desktop_user_info a').first();
  }

  get navLinks(): Locator {
    return this.page.locator('#top-menu a, .top-menu a');
  }

  async searchFor(term: string) {
    await this.searchInput.fill(term);
    await this.searchInput.press('Enter');
  }
}
