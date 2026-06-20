import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import { ProductPage } from '../pages/ProductPage';
import { SEARCH } from '../fixtures/testData';

test.describe('Module 3: Product Detail Page', () => {
  let homePage: HomePage;
  let searchPage: SearchResultsPage;
  let productPage: ProductPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    searchPage = new SearchResultsPage(page);
    productPage = new ProductPage(page);

    // Navigate to search results and open first product
    await homePage.goto();
    await homePage.searchFor(SEARCH.validTerm);
    await page.waitForLoadState('domcontentloaded');
    await searchPage.clickFirstProduct();
    await page.waitForLoadState('domcontentloaded');
  });

  test('TC009 - Product detail page displays name, price, and add-to-cart button', async () => {
    await expect(productPage.productName).toBeVisible();
    await expect(productPage.productPrice).toBeVisible();
    await expect(productPage.addToCartButton).toBeVisible();

    const name = await productPage.productName.textContent();
    expect(name?.trim().length).toBeGreaterThan(0);
  });

  test('TC010 - Product quantity can be incremented', async () => {
    const before = await productPage.getQuantityValue();

    await productPage.incrementQuantity(1);

    const after = await productPage.getQuantityValue();
    expect(parseInt(after)).toBeGreaterThan(parseInt(before));
  });

  test('TC011 - Product main image is loaded', async ({ page }) => {
    await expect(productPage.productImage).toBeVisible();

    const src = await productPage.productImage.getAttribute('src');
    expect(src).toBeTruthy();
    expect(src).not.toBe('');

    // Verify image src is a non-empty URL
    expect(src).toMatch(/\.(jpg|jpeg|png|webp|gif)/i);
  });

  test('TC012 - Add product to cart updates cart count', async ({ page }) => {
    // Record cart count before
    const cartCountBefore = await homePage.cartCount.textContent().catch(() => '0');
    const before = parseInt((cartCountBefore ?? '0').replace(/[^0-9]/g, '')) || 0;

    await productPage.addToCart();

    // Dismiss modal if present
    const modal = page.locator('#blockcart-modal, .modal.show').first();
    if (await modal.isVisible({ timeout: 3000 }).catch(() => false)) {
      await page.locator('[data-dismiss="modal"], .modal .btn-secondary, .modal .btn').filter({ hasText: /continue/i }).first().click();
      await modal.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
    }

    // Cart count should have increased
    const cartCountAfter = await homePage.cartCount.textContent().catch(() => '0');
    const after = parseInt((cartCountAfter ?? '0').replace(/[^0-9]/g, '')) || 0;
    expect(after).toBeGreaterThan(before);
  });
});
