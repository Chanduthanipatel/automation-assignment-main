import { test, expect } from '@playwright/test';
import { AuthPage } from '../pages/AuthPage';
import { USERS, ERRORS } from '../fixtures/testData';

test.describe('Module 5: User Authentication', () => {
  let authPage: AuthPage;

  test.beforeEach(async ({ page }) => {
    authPage = new AuthPage(page);
  });

  test('TC017 - Login page loads with email and password fields', async () => {
    await authPage.gotoLogin();

    await expect(authPage.emailInput).toBeVisible();
    await expect(authPage.passwordInput).toBeVisible();
    await expect(authPage.signInButton).toBeVisible();
  });

  test('TC018 - Login with invalid credentials shows error', async ({ page }) => {
    await authPage.gotoLogin();
    await authPage.login(USERS.invalid.email, USERS.invalid.password);

    await page.waitForLoadState('domcontentloaded');

    // Error message visible
    const error = page.locator('.alert-danger, #notifications .alert').first();
    await expect(error).toBeVisible({ timeout: 10000 });

    const errorText = await error.textContent() ?? '';
    expect(errorText.toLowerCase()).toMatch(/authentication failed|invalid|incorrect/i);
  });

  test('TC019 - Login with valid credentials redirects to My Account', async ({ page }) => {
    await authPage.gotoLogin();
    await authPage.login(USERS.valid.email, USERS.valid.password);

    await page.waitForLoadState('domcontentloaded');

    // Should be on my-account page
    await expect(page).toHaveURL(/my-account|account/i, { timeout: 15000 });

    // Account name or welcome message visible
    const accountHeading = page.locator('h1, .page-header h1').filter({ hasText: /account|profile/i }).first();
    await expect(accountHeading).toBeVisible();
  });

  test('TC020 - Registration page shows all required form fields', async ({ page }) => {
    await authPage.gotoRegistration();
    await page.waitForLoadState('domcontentloaded');

    await expect(authPage.firstNameInput).toBeVisible();
    await expect(authPage.lastNameInput).toBeVisible();
    await expect(authPage.registerEmailInput).toBeVisible();
    await expect(authPage.registerPasswordInput).toBeVisible();

    // Register/Submit button
    const submitBtn = page.locator('button[type="submit"], .form-footer button').first();
    await expect(submitBtn).toBeVisible();
  });
});
