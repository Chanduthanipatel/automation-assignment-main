import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import { SEARCH } from '../fixtures/testData';

test.describe('Module 2: Search', () => {
  let homePage: HomePage;
  let searchPage: SearchResultsPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    searchPage = new SearchResultsPage(page);
    await homePage.goto();
  });

  test('TC005 - Search for a valid product returns results', async ({ page }) => {
    await homePage.searchFor(SEARCH.validTerm);

    await page.waitForLoadState('domcontentloaded');

    const count = await searchPage.getProductCount();
    expect(count).toBeGreaterThan(0);

    // Each result shows a name and price
    const firstCard = searchPage.productCards.first();
    await expect(firstCard.locator('.product-title a, h3 a').first()).toBeVisible();
    await expect(firstCard.locator('.price, .product-price-and-shipping').first()).toBeVisible();
  });

  test('TC006 - Search with invalid term shows no results', async ({ page }) => {
    await homePage.searchFor(SEARCH.invalidTerm);
    await page.waitForLoadState('domcontentloaded');

    const count = await searchPage.getProductCount();
    expect(count).toBe(0);

    // No-results message appears
    const noResults = page.locator('.alert, .alert-warning, #js-product-list').filter({
      hasText: /no results|no product|0 products/i,
    }).first();
    await expect(noResults).toBeVisible();
  });

  test('TC007 - Search results contain the searched keyword in product names', async ({ page }) => {
    await homePage.searchFor(SEARCH.partialTerm);
    await page.waitForLoadState('domcontentloaded');

    const count = await searchPage.getProductCount();
    expect(count).toBeGreaterThan(0);

    // At least one product name contains the search term
    const productNames = await searchPage.productNames.allTextContents();
    const hasMatch = productNames.some(name =>
      name.toLowerCase().includes(SEARCH.partialTerm.toLowerCase())
    );
    expect(hasMatch).toBeTruthy();
  });

  test('TC008 - Search via search icon button', async ({ page }) => {
    // Fill search and click submit button (not Enter key)
    await homePage.searchInput.fill(SEARCH.validTerm);
    await page.locator('button[type="submit"].btn, button.search, button[aria-label*="search" i]').first().click();

    await page.waitForLoadState('domcontentloaded');

    const count = await searchPage.getProductCount();
    expect(count).toBeGreaterThan(0);
  });
});
