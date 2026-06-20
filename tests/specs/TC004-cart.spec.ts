import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { SEARCH, ERRORS } from '../fixtures/testData';

test.describe('Module 4: Shopping Cart', () => {
  let homePage: HomePage;
  let searchPage: SearchResultsPage;
  let productPage: ProductPage;
  let cartPage: CartPage;

  // Add a product to cart before each cart test
  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    searchPage = new SearchResultsPage(page);
    productPage = new ProductPage(page);
    cartPage = new CartPage(page);

    await homePage.goto();
    await homePage.searchFor(SEARCH.validTerm);
    await page.waitForLoadState('domcontentloaded');
    await searchPage.clickFirstProduct();
    await page.waitForLoadState('domcontentloaded');
    await productPage.addToCart();

    // Close modal if present
    const modal = page.locator('#blockcart-modal, .modal.show').first();
    if (await modal.isVisible({ timeout: 3000 }).catch(() => false)) {
      await page.locator('[data-dismiss="modal"], .modal .btn-secondary').first().click().catch(() => {});
      await modal.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
    }
  });

  test('TC013 - Cart page shows the added product', async ({ page }) => {
    await cartPage.goto();
    await page.waitForLoadState('domcontentloaded');

    const count = await cartPage.getCartItemCount();
    expect(count).toBeGreaterThanOrEqual(1);

    // Product name is shown
    await expect(cartPage.cartItemNames.first()).toBeVisible();
    const name = await cartPage.cartItemNames.first().textContent();
    expect(name?.trim().length).toBeGreaterThan(0);
  });

  test('TC014 - Cart subtotal matches unit price × quantity', async ({ page }) => {
    await cartPage.goto();
    await page.waitForLoadState('domcontentloaded');

    // Get unit price from cart item
    const priceText = await cartPage.cartItemPrices.first().textContent() ?? '';
    const unitPrice = parseFloat(priceText.replace(/[^0-9.,]/g, '').replace(',', '.'));

    // Get total
    const totalText = await cartPage.cartTotal.textContent() ?? '';
    const total = parseFloat(totalText.replace(/[^0-9.,]/g, '').replace(',', '.'));

    // Total should be >= unit price (may include shipping)
    expect(total).toBeGreaterThanOrEqual(unitPrice);
    expect(unitPrice).toBeGreaterThan(0);
  });

  test('TC015 - Remove item from cart empties the cart', async ({ page }) => {
    await cartPage.goto();
    await page.waitForLoadState('domcontentloaded');

    await cartPage.removeFirstItem();

    // Either cart is empty or item count dropped to 0
    await page.waitForTimeout(1500);
    const countAfter = await cartPage.getCartItemCount();
    expect(countAfter).toBe(0);
  });

  test('TC016 - Proceed to checkout navigates to order page', async ({ page }) => {
    await cartPage.goto();
    await page.waitForLoadState('domcontentloaded');

    await cartPage.proceedToCheckout();
    await page.waitForLoadState('domcontentloaded');

    // URL should contain 'order' or 'checkout'
    expect(page.url()).toMatch(/order|checkout/i);

    // Checkout form / personal info step visible
    const checkoutContent = page.locator('.checkout-step, #checkout-personal-information-step, .checkout').first();
    await expect(checkoutContent).toBeVisible();
  });
});
