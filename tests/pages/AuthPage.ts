import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class AuthPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // Login form
  get emailInput(): Locator {
    return this.page.locator('input[name="email"]').first();
  }

  get passwordInput(): Locator {
    return this.page.locator('input[name="password"]').first();
  }

  get signInButton(): Locator {
    return this.page.locator('button#submit-login, button[data-link-action="sign-in"], .form-footer button[type="submit"]').first();
  }

  get loginError(): Locator {
    return this.page.locator('.alert-danger li, #notifications .alert-danger').first();
  }

  // Registration form
  get firstNameInput(): Locator {
    return this.page.locator('input[name="firstname"]').first();
  }

  get lastNameInput(): Locator {
    return this.page.locator('input[name="lastname"]').first();
  }

  get registerEmailInput(): Locator {
    return this.page.locator('input[name="email"]').first();
  }

  get registerPasswordInput(): Locator {
    return this.page.locator('input[name="password"]').first();
  }

  get birthdayInput(): Locator {
    return this.page.locator('input[name="birthday"]').first();
  }

  get registerButton(): Locator {
    return this.page.locator('button[data-link-action="save-customer"], footer button[type="submit"]').first();
  }

  // My account indicator (logged-in state)
  get accountName(): Locator {
    return this.page.locator('.account span, .user-info .account .hidden-sm-down').first();
  }

  async gotoLogin() {
    await this.navigate('/en/login');
  }

  async gotoRegistration() {
    await this.navigate('/en/registration');
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }
}
