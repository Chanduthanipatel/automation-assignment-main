export const BASE_URL = process.env.BASE_URL || 'https://fo.demo.prestashop.com';

export const SEARCH = {
  validTerm: 'Mug',
  invalidTerm: 'xyznotaproduct12345',
  partialTerm: 'T-shirt',
};

export const CATEGORIES = {
  clothes: 'Clothes',
  accessories: 'Accessories',
  art: 'Art',
};

export const USERS = {
  valid: {
    email: 'pub@prestashop.com',
    password: 'prestashop_demo',
    firstName: 'John',
    lastName: 'DOE',
  },
  invalid: {
    email: 'invalid@test.com',
    password: 'wrongpassword123',
  },
};

export const ERRORS = {
  authFailed: 'Authentication failed',
  emptyCart: 'Your cart is empty',
};
