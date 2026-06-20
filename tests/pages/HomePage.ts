import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get featuredProducts(): Locator {
    return this.page.locator('.products article, .product-miniature');
  }

  get bannerSection(): Locator {
    return this.page.locator('.home-slider, #carousel, .slider-container').first();
  }

  get footer(): Locator {
    return this.page.locator('footer#footer, .footer-container');
  }

  get footerContactLink(): Locator {
    return this.page.locator('footer a').filter({ hasText: /contact/i }).first();
  }

  get footerSitemapLink(): Locator {
    return this.page.locator('footer a').filter({ hasText: /sitemap/i }).first();
  }

  get newsletterInput(): Locator {
    return this.page.locator('input[name="email"][class*="newsletter"], #newsletter-input').first();
  }

  async goto() {
    await this.navigate('/en/');
  }

  async clickNavCategory(categoryName: string) {
    await this.navLinks.filter({ hasText: categoryName }).first().click();
  }
}
