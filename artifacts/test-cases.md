# Test Case Register — PrestaShop Demo Storefront

| Field | Value |
|-------|-------|
| **Application** | PrestaShop Classic Demo |
| **Base URL** | https://fo.demo.prestashop.com/ |
| **Prepared by** | Chandu R. |
| **Version** | 1.0 |
| **Date** | 2026-06-20 |
| **Total Test Cases** | 20 |
| **Browser** | Chromium (headless) |

---

## Module 1 — Homepage & Navigation

### TC001 — Homepage loads without errors

| Field | Detail |
|-------|--------|
| **Priority** | High |
| **Type** | Smoke |
| **Precondition** | Browser is open; network is available |

**Steps:**
1. Open `https://fo.demo.prestashop.com/en/` in Chromium
2. Wait for the page to reach `load` state
3. Read the document `<title>`
4. Check that the header element is visible
5. Check that the footer element is visible
6. Open browser console and check for JS errors

**Expected Result:** Page title contains "My Store"; header and footer are visible; no critical console errors are present.

---

### TC002 — Top navigation menu renders all categories

| Field | Detail |
|-------|--------|
| **Priority** | High |
| **Type** | Functional |
| **Precondition** | Homepage is fully loaded (TC001 passes) |

**Steps:**
1. Locate the top navigation bar
2. Count the number of visible category links
3. Verify "Clothes", "Accessories", and "Art" are present
4. Confirm each link is clickable (not disabled)

**Expected Result:** At minimum 3 category links are visible and interactive.

---

### TC003 — Clicking a category loads the correct product grid

| Field | Detail |
|-------|--------|
| **Priority** | High |
| **Type** | Functional |
| **Precondition** | Homepage is fully loaded |

**Steps:**
1. Click "Clothes" in the top navigation
2. Wait for the category page to load
3. Check the breadcrumb trail
4. Count visible product cards in the grid

**Expected Result:** Category page renders; breadcrumb shows "Clothes"; at least 1 product card is displayed.

---

### TC004 — Footer contains required links

| Field | Detail |
|-------|--------|
| **Priority** | Medium |
| **Type** | Functional |
| **Precondition** | Homepage is fully loaded |

**Steps:**
1. Scroll to the bottom of the homepage
2. Locate the footer element
3. Check for "Contact us" link
4. Check for "Sitemap" link
5. Check for at least one social media icon

**Expected Result:** Footer is visible and contains "Contact us", "Sitemap", and social media icons.

---

## Module 2 — Product Search

### TC005 — Valid search term returns results

| Field | Detail |
|-------|--------|
| **Priority** | High |
| **Type** | Functional |
| **Precondition** | Homepage is loaded |

**Steps:**
1. Click the search input in the header
2. Type "Mug"
3. Press Enter
4. Wait for the search results page to load
5. Count visible product cards

**Expected Result:** Results page loads; at least 1 product card is shown; each card displays a product name and price.

---

### TC006 — Invalid search term shows no-results message

| Field | Detail |
|-------|--------|
| **Priority** | Medium |
| **Type** | Functional (Negative) |
| **Precondition** | Homepage is loaded |

**Steps:**
1. Click the search input
2. Type "xyznotaproduct12345"
3. Press Enter
4. Wait for the results page to load
5. Check for a no-results message
6. Verify no product cards are rendered

**Expected Result:** Page displays a "No results found" message (or equivalent); zero product cards are shown.

---

### TC007 — Search results match the searched keyword

| Field | Detail |
|-------|--------|
| **Priority** | Medium |
| **Type** | Functional |
| **Precondition** | Homepage is loaded |

**Steps:**
1. Search for "T-shirt"
2. Wait for results to load
3. Read the title text of each result card
4. Assert each title contains the string "T-shirt" (case-insensitive)

**Expected Result:** Every displayed product card title includes "T-shirt".

---

### TC008 — Search can be triggered with the magnifier icon

| Field | Detail |
|-------|--------|
| **Priority** | Low |
| **Type** | Functional |
| **Precondition** | Homepage is loaded |

**Steps:**
1. Click the search input
2. Type "Mug"
3. Click the search icon button (magnifier) instead of pressing Enter
4. Wait for the results page

**Expected Result:** Identical outcome to TC005 — results page loads with matching products.

---

## Module 3 — Product Detail Page

### TC009 — Product detail page displays core information

| Field | Detail |
|-------|--------|
| **Priority** | High |
| **Type** | Functional |
| **Precondition** | At least one product is visible in search or category results |

**Steps:**
1. Perform a search for "Mug" or navigate to the Clothes category
2. Click the first product card
3. Wait for the product detail page to load
4. Verify the product name element is visible and non-empty
5. Verify the price element is visible
6. Verify the "Add to Cart" button is present and enabled

**Expected Result:** Product name, price, and "Add to Cart" button are all visible and readable.

---

### TC010 — Quantity spinner increments correctly

| Field | Detail |
|-------|--------|
| **Priority** | Medium |
| **Type** | Functional |
| **Precondition** | Product detail page is open |

**Steps:**
1. Locate the quantity input field (default value: 1)
2. Click the `+` increment button once
3. Read the current value of the quantity input

**Expected Result:** Quantity input displays "2".

---

### TC011 — Main product image is present and loaded

| Field | Detail |
|-------|--------|
| **Priority** | Medium |
| **Type** | Functional |
| **Precondition** | Product detail page is open |

**Steps:**
1. Locate the main product image element (`<img>` in the image gallery)
2. Read the `src` attribute
3. Verify the `src` is non-empty and not a placeholder

**Expected Result:** Image element is present; `src` attribute contains a valid URL (non-empty, not a broken reference).

---

### TC012 — Adding to cart updates the header badge

| Field | Detail |
|-------|--------|
| **Priority** | High |
| **Type** | Functional |
| **Precondition** | Product detail page is open; cart is empty or badge count is known |

**Steps:**
1. Note the current cart badge count (or confirm it shows 0)
2. Click "Add to Cart"
3. Wait for the confirmation modal or cart badge to update
4. Read the new cart badge count

**Expected Result:** Cart badge count increases by exactly 1 from its previous value.

---

## Module 4 — Shopping Cart

### TC013 — Cart displays the product that was added

| Field | Detail |
|-------|--------|
| **Priority** | High |
| **Type** | Functional |
| **Precondition** | A product has been added to the cart (TC012) |

**Steps:**
1. Navigate to `/en/cart`
2. Wait for the cart page to load
3. Read the product name in the first cart line item
4. Read the unit price and quantity shown

**Expected Result:** Cart shows the correct product name, price, and quantity matching what was added.

---

### TC014 — Subtotal is calculated as unit price × quantity

| Field | Detail |
|-------|--------|
| **Priority** | High |
| **Type** | Functional |
| **Precondition** | Cart page loaded with 1 item at quantity 2 |

**Steps:**
1. Read the unit price of the cart item
2. Read the quantity value
3. Multiply unit price × quantity
4. Read the displayed subtotal
5. Assert calculated value equals displayed subtotal

**Expected Result:** Displayed subtotal matches the manual calculation (unit price × quantity).

---

### TC015 — Removing the only item leaves the cart empty

| Field | Detail |
|-------|--------|
| **Priority** | High |
| **Type** | Functional |
| **Precondition** | Cart contains exactly 1 product |

**Steps:**
1. Locate the delete icon for the cart item
2. Click the delete icon
3. Wait for the cart to update
4. Check for the empty-cart message
5. Verify no product rows remain

**Expected Result:** "Your cart is empty." message (or equivalent) is displayed; no product rows are visible.

---

### TC016 — Checkout button navigates to the order page

| Field | Detail |
|-------|--------|
| **Priority** | High |
| **Type** | Functional |
| **Precondition** | Cart contains at least 1 item |

**Steps:**
1. Click "Proceed to Checkout"
2. Wait for the page navigation to complete
3. Check the current URL
4. Verify the personal information step is shown

**Expected Result:** URL contains `/en/order`; first checkout step (personal info or address) is rendered.

---

## Module 5 — User Authentication

### TC017 — Login page renders required form fields

| Field | Detail |
|-------|--------|
| **Priority** | High |
| **Type** | Functional |
| **Precondition** | None |

**Steps:**
1. Navigate directly to `/en/login`
2. Wait for the page to load
3. Check for the email input field
4. Check for the password input field
5. Check for the Sign In submit button

**Expected Result:** Login form is displayed with email field, password field, and a Sign In button — all visible and enabled.

---

### TC018 — Wrong credentials display an authentication error

| Field | Detail |
|-------|--------|
| **Priority** | High |
| **Type** | Functional (Negative) |
| **Precondition** | Login page is loaded |

**Steps:**
1. Enter `invalid@test.com` in the email field
2. Enter `wrongpass` in the password field
3. Click "Sign In"
4. Wait for the response
5. Check for an error alert or inline message

**Expected Result:** Error message "Authentication failed." is displayed; user remains on the login page.

---

### TC019 — Valid credentials redirect to My Account

| Field | Detail |
|-------|--------|
| **Priority** | High |
| **Type** | Functional |
| **Precondition** | A valid account exists (`pub@prestashop.com` / `prestashop_demo`) |

**Steps:**
1. Enter `pub@prestashop.com` in the email field
2. Enter `prestashop_demo` in the password field
3. Click "Sign In"
4. Wait for navigation to complete
5. Check the current URL
6. Verify the user's name appears in the header

**Expected Result:** URL contains `/en/my-account`; the authenticated user's name is displayed in the header area.

---

### TC020 — Registration form shows all required fields

| Field | Detail |
|-------|--------|
| **Priority** | High |
| **Type** | Functional |
| **Precondition** | None |

**Steps:**
1. Navigate to `/en/registration`
2. Wait for the page to load
3. Check for: First name field
4. Check for: Last name field
5. Check for: Email field
6. Check for: Password field
7. Check for: Birthday / date-of-birth field

**Expected Result:** All five fields — first name, last name, email, password, and birthday — are rendered and visible.

---

## Test Summary

| Module | Total | High | Medium | Low | Pass Target |
|--------|-------|------|--------|-----|-------------|
| Homepage & Navigation | 4 | 3 | 1 | 0 | 4/4 |
| Product Search | 4 | 1 | 2 | 1 | 4/4 |
| Product Detail Page | 4 | 2 | 2 | 0 | 4/4 |
| Shopping Cart | 4 | 4 | 0 | 0 | 4/4 |
| User Authentication | 4 | 4 | 0 | 0 | 4/4 |
| **Total** | **20** | **14** | **5** | **1** | **20/20** |

---

## Execution Checklist

- [ ] Node.js ≥ 18 installed
- [ ] `npm install` completed
- [ ] `npx playwright install chromium` completed
- [ ] Mock server starts without port conflicts (default: 3000)
- [ ] All 20 tests pass against mock server before switching to live URL
- [ ] HTML report reviewed at `playwright-report/index.html`
- [ ] No flaky tests present (all pass on re-run without `--retries`)
