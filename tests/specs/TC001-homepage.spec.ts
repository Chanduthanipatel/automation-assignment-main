import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Module 1: Homepage & Navigation', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.goto();
  });

  test('TC001 - Homepage loads successfully', async ({ page }) => {
    const title = await homePage.getTitle();
    expect(title.toLowerCase()).toMatch(/store|prestashop|my store/i);

    // Header is visible
    await expect(page.locator('header#header, header').first()).toBeVisible();

    // Footer is visible
    await expect(homePage.footer.first()).toBeVisible();
  });

  test('TC002 - Main navigation categories are visible', async () => {
    const navLinks = homePage.navLinks;
    const count = await navLinks.count();
    expect(count).toBeGreaterThanOrEqual(3);

    // At least one category link visible
    const texts = await navLinks.allTextContents();
    const hasClothes = texts.some(t => /clothes|accessories|art|women|men/i.test(t));
    expect(hasClothes).toBeTruthy();
  });

  test('TC003 - Navigate to Clothes category page', async ({ page }) => {
    await homePage.clickNavCategory('Clothes');

    // Breadcrumb or heading contains category name
    await expect(
      page.locator('.breadcrumb, h1').filter({ hasText: /clothes/i }).first()
    ).toBeVisible({ timeout: 15000 });

    // At least one product in the grid
    const products = page.locator('.product-miniature, .products article');
    await expect(products.first()).toBeVisible();
    expect(await products.count()).toBeGreaterThanOrEqual(1);
  });

  test('TC004 - Footer contains key links', async ({ page }) => {
    // Scroll to footer
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect(homePage.footer.first()).toBeVisible();

    // "Contact us" link exists in footer
    const contactLink = page.locator('footer a').filter({ hasText: /contact/i }).first();
    await expect(contactLink).toBeVisible();
  });
});
