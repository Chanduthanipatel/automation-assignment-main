/**
 * Minimal PrestaShop-compatible mock server.
 * Serves HTML pages whose DOM structure matches the PrestaShop Classic theme
 * selectors used in the Playwright test suite.
 *
 * Run: node mock-server.js
 * Listens on: http://localhost:3000
 */

const http = require('http');
const { parse: parseUrl } = require('url');
const { parse: parseQs } = require('querystring');

const PORT = 3000;

// In-memory cart and session store (keyed by sessionId cookie)
const sessions = {};

function getSession(req) {
  const cookie = req.headers.cookie || '';
  const match = cookie.match(/sid=([^;]+)/);
  const sid = match ? match[1] : Math.random().toString(36).slice(2);
  if (!sessions[sid]) sessions[sid] = { cart: [], loggedIn: false, user: null };
  return { sid, data: sessions[sid] };
}

function setCookie(res, name, value) {
  res.setHeader('Set-Cookie', `${name}=${value}; Path=/; HttpOnly`);
}

// ── HTML helpers ───────────────────────────────────────────────────────────

function layout(title, body, cartCount = 0) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${title}</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 0; }
    header#header { background: #25b9d7; padding: 10px 20px; display: flex; align-items: center; gap: 20px; }
    header#header a { color: white; text-decoration: none; font-weight: bold; }
    #top-menu { display: flex; gap: 15px; }
    #top-menu a { color: white; text-decoration: none; }
    .cart-preview { color: white; }
    .cart-products-count { background: red; color: white; border-radius: 50%; padding: 2px 6px; font-size: 12px; }
    .user-info a { color: white; }
    main { padding: 20px; }
    footer#footer { background: #f7f7f7; padding: 20px; margin-top: 40px; }
    footer#footer a { margin-right: 15px; color: #666; text-decoration: none; }
    .product-miniature { display: inline-block; border: 1px solid #ddd; padding: 10px; margin: 10px; width: 180px; vertical-align: top; }
    .product-miniature .product-title a { font-weight: bold; color: #333; text-decoration: none; }
    .product-miniature .price { color: #25b9d7; font-size: 18px; }
    .product-miniature img { width: 100%; }
    .alert { padding: 10px; border-radius: 4px; margin: 10px 0; }
    .alert-warning { background: #fff3cd; border: 1px solid #ffc107; }
    .alert-danger { background: #f8d7da; border: 1px solid #dc3545; color: #721c24; padding: 12px; }
    .alert-danger li { list-style: none; }
    .btn { padding: 10px 20px; background: #25b9d7; color: white; border: none; cursor: pointer; border-radius: 4px; font-size: 14px; }
    .btn:hover { background: #1a8fa3; }
    .add-to-cart { padding: 12px 24px; background: #25b9d7; color: white; border: none; cursor: pointer; border-radius: 4px; font-size: 16px; }
    .cart-item { display: flex; gap: 20px; border-bottom: 1px solid #eee; padding: 15px 0; align-items: center; }
    .remove-from-cart { color: red; cursor: pointer; background: none; border: none; font-size: 18px; }
    .cart-total { font-size: 20px; font-weight: bold; margin: 20px 0; }
    .cart-total .value { color: #25b9d7; }
    form { max-width: 500px; }
    form label { display: block; margin: 10px 0 4px; font-weight: bold; }
    form input[type=text], form input[type=email], form input[type=password], form input[type=date] {
      width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box; }
    .breadcrumb { color: #666; margin-bottom: 15px; }
    .checkout a, .checkout-btn { display: inline-block; padding: 12px 30px; background: #4caf50; color: white; border-radius: 4px; text-decoration: none; cursor: pointer; border: none; font-size: 16px; }
    .images-container img { max-width: 300px; border: 1px solid #ddd; }
    .current-price { font-size: 24px; color: #25b9d7; margin: 15px 0; }
    .product-quantity { display: flex; align-items: center; gap: 8px; }
    .input-group-btn button { background: #eee; border: 1px solid #ccc; padding: 4px 10px; cursor: pointer; font-size: 18px; }
    .cart-empty { color: #888; font-size: 18px; margin: 30px 0; }
    .checkout-step { padding: 20px; border: 1px solid #ddd; border-radius: 4px; }
    .page-header h1 { font-size: 28px; }
  </style>
</head>
<body>
  <header id="header">
    <a href="/en/" id="logo">My Store</a>
    <form method="get" action="/en/search" style="display:flex;gap:8px;">
      <input name="s" type="text" placeholder="Search..." style="padding:6px;width:220px;border:1px solid #fff;border-radius:4px;" />
      <button type="submit" class="btn" style="padding:6px 14px;">&#128269;</button>
    </form>
    <nav id="_desktop_top_menu">
      <ul id="top-menu" style="list-style:none;display:flex;gap:15px;margin:0;padding:0;">
        <li><a href="/en/clothes">Clothes</a></li>
        <li><a href="/en/accessories">Accessories</a></li>
        <li><a href="/en/art">Art</a></li>
      </ul>
    </nav>
    <div class="cart-preview" id="_desktop_cart">
      <a href="/en/cart" style="color:white;">
        Cart <span class="cart-products-count">${cartCount}</span>
      </a>
    </div>
    <div class="user-info" id="_desktop_user_info">
      <a href="/en/login">Sign in</a>
    </div>
  </header>
  <main>${body}</main>
  <footer id="footer">
    <div class="footer-container">
      <a href="/en/contact-us">Contact us</a>
      <a href="/en/sitemap">Sitemap</a>
      <a href="/en/stores">Our stores</a>
    </div>
  </footer>
</body>
</html>`;
}

function productCard(name, price, slug) {
  return `<article class="product-miniature" data-id-product="1">
    <a href="/en/accessories/${slug}.html" class="product-thumbnail">
      <img src="/img/${slug}.jpg" alt="${name}" />
    </a>
    <div class="product-title"><a href="/en/accessories/${slug}.html">${name}</a></div>
    <div class="product-price-and-shipping">
      <span class="price">$${price}</span>
    </div>
  </article>`;
}

// ── Route handlers ─────────────────────────────────────────────────────────

function homePage(session) {
  const body = `
    <div class="breadcrumb">Home</div>
    <h2>Featured Products</h2>
    <section class="products">
      ${productCard('Hummingbird Printed Mug', '14.90', 'hummingbird-mug')}
      ${productCard('Hummingbird Printed T-Shirt', '23.90', 'hummingbird-tshirt')}
      ${productCard('The Adventure Begins Framed Poster', '29.90', 'adventure-poster')}
      ${productCard('Brown Bear Notebook', '12.90', 'brown-bear-notebook')}
    </section>`;
  return layout('My Store', body, session.cart.length);
}

function categoryPage(session, categoryName) {
  const products = {
    clothes: [
      { name: 'Hummingbird Printed T-Shirt', price: '23.90', slug: 'hummingbird-tshirt' },
      { name: 'Hummingbird Printed Sweater', price: '35.90', slug: 'hummingbird-sweater' },
    ],
    accessories: [
      { name: 'Hummingbird Printed Mug', price: '14.90', slug: 'hummingbird-mug' },
      { name: 'Brown Bear Notebook', price: '12.90', slug: 'brown-bear-notebook' },
    ],
    art: [
      { name: 'The Adventure Begins Framed Poster', price: '29.90', slug: 'adventure-poster' },
    ],
  };
  const list = products[categoryName.toLowerCase()] || [];
  const label = categoryName.charAt(0).toUpperCase() + categoryName.slice(1);
  const body = `
    <div class="breadcrumb">Home / ${label}</div>
    <h1 class="h1">${label}</h1>
    <section class="products">
      ${list.map(p => productCard(p.name, p.price, p.slug)).join('')}
    </section>`;
  return layout(`${label} - My Store`, body, session.cart.length);
}

function searchPage(session, query) {
  const allProducts = [
    { name: 'Hummingbird Printed Mug', price: '14.90', slug: 'hummingbird-mug' },
    { name: 'Hummingbird Printed T-Shirt', price: '23.90', slug: 'hummingbird-tshirt' },
    { name: 'Hummingbird Printed Sweater', price: '35.90', slug: 'hummingbird-sweater' },
    { name: 'Brown Bear Notebook', price: '12.90', slug: 'brown-bear-notebook' },
    { name: 'The Adventure Begins Framed Poster', price: '29.90', slug: 'adventure-poster' },
  ];
  const q = (query || '').toLowerCase();
  const results = allProducts.filter(p => p.name.toLowerCase().includes(q));

  if (results.length === 0) {
    const body = `
      <div id="js-product-list-top">
        <p class="alert alert-warning">0 products found for "${query}"</p>
      </div>
      <div id="js-product-list" class="products"></div>`;
    return layout(`Search results for "${query}" - My Store`, body, session.cart.length);
  }

  const body = `
    <div id="js-product-list-header">
      <div class="total-products">${results.length} product(s) found</div>
    </div>
    <div id="js-product-list">
      <section class="products">
        ${results.map(p => productCard(p.name, p.price, p.slug)).join('')}
      </section>
    </div>`;
  return layout(`Search results for "${query}" - My Store`, body, session.cart.length);
}

function productDetailPage(session, slug) {
  const products = {
    'hummingbird-mug': { name: 'Hummingbird Printed Mug', price: '14.90', desc: 'A stylish mug with hummingbird print.' },
    'hummingbird-tshirt': { name: 'Hummingbird Printed T-Shirt', price: '23.90', desc: 'Comfortable cotton t-shirt.' },
    'hummingbird-sweater': { name: 'Hummingbird Printed Sweater', price: '35.90', desc: 'Warm wool sweater.' },
    'brown-bear-notebook': { name: 'Brown Bear Notebook', price: '12.90', desc: 'A6 lined notebook with bear cover.' },
    'adventure-poster': { name: 'The Adventure Begins Framed Poster', price: '29.90', desc: 'Motivational framed art poster.' },
  };
  const p = products[slug] || { name: 'Product', price: '0.00', desc: 'Description' };
  const body = `
    <div class="breadcrumb">Home / Accessories / ${p.name}</div>
    <div style="display:flex;gap:30px;">
      <div class="images-container">
        <img src="/img/${slug}.jpg" alt="${p.name}" />
      </div>
      <div>
        <h1 class="h1" itemprop="name">${p.name}</h1>
        <div class="current-price">
          <span itemprop="price">$${p.price}</span>
        </div>
        <div id="description" class="product-description"><p>${p.desc}</p></div>
        <div class="product-quantity">
          <label>Quantity</label>
          <div class="input-group">
            <div class="input-group-btn">
              <button class="bootstrap-touchspin-down" type="button" onclick="
                var q=document.querySelector('[name=qty]');
                q.value=Math.max(1,parseInt(q.value)-1);">-</button>
            </div>
            <input type="number" name="qty" class="product-quantity" value="1" min="1" style="width:60px;text-align:center;padding:4px;" />
            <div class="input-group-btn">
              <button class="bootstrap-touchspin-up" data-field-qty="qty" type="button" onclick="
                var q=document.querySelector('[name=qty]');
                q.value=parseInt(q.value)+1;">+</button>
            </div>
          </div>
        </div>
        <br/>
        <form method="post" action="/en/cart/add">
          <input type="hidden" name="slug" value="${slug}" />
          <input type="hidden" name="price" value="${p.price}" />
          <input type="hidden" name="name" value="${p.name}" />
          <button type="submit" class="add-to-cart btn" data-button-action="add-to-cart">Add to Cart</button>
        </form>
        <div id="blockcart-modal" class="modal" style="display:none;"></div>
      </div>
    </div>`;
  return layout(`${p.name} - My Store`, body, session.cart.length);
}

function cartPage(session) {
  const cart = session.cart;
  let itemsHtml = '';
  let subtotal = 0;

  if (cart.length === 0) {
    itemsHtml = '<p class="cart-empty">Your cart is empty</p>';
  } else {
    for (let i = 0; i < cart.length; i++) {
      const item = cart[i];
      subtotal += parseFloat(item.price) * item.qty;
      itemsHtml += `<div class="cart-item">
        <div class="product-line-info">
          <a class="product-name" href="/en/accessories/${item.slug}.html">${item.name}</a>
          <span>x${item.qty}</span>
        </div>
        <div class="price">$${(parseFloat(item.price) * item.qty).toFixed(2)}</div>
        <form method="post" action="/en/cart/remove" style="display:inline;">
          <input type="hidden" name="index" value="${i}" />
          <button type="submit" class="remove-from-cart" title="Remove">&#10005;</button>
        </form>
      </div>`;
    }
  }

  const body = `
    <h1 class="page-header"><h1>Shopping Cart</h1></h1>
    <div class="cart-overview">
      ${itemsHtml}
    </div>
    ${cart.length > 0 ? `
    <div class="cart-total">
      Total: <span class="value">$${subtotal.toFixed(2)}</span>
    </div>
    <div class="checkout">
      <a href="/en/order" class="checkout-btn btn">Proceed to Checkout</a>
    </div>` : ''}`;
  return layout('Cart - My Store', body, cart.length);
}

function checkoutPage(session) {
  const body = `
    <h1>Checkout</h1>
    <div class="checkout-step" id="checkout-personal-information-step">
      <h2>Personal Information</h2>
      <form>
        <label>First name</label>
        <input type="text" name="firstname" />
        <label>Last name</label>
        <input type="text" name="lastname" />
        <label>Email</label>
        <input type="email" name="email" />
        <br/><br/>
        <button type="submit" class="btn">Continue</button>
      </form>
    </div>`;
  return layout('Checkout - My Store', body, session.cart.length);
}

function loginPage(session, error = '') {
  const errorHtml = error
    ? `<div class="alert alert-danger"><ul><li>${error}</li></ul></div>`
    : '';
  const body = `
    <h1>Sign In</h1>
    ${errorHtml}
    <form method="post" action="/en/login/submit">
      <label>Email address</label>
      <input type="email" name="email" />
      <label>Password</label>
      <input type="password" name="password" />
      <br/><br/>
      <button type="submit" id="submit-login" class="btn" data-link-action="sign-in">Sign in</button>
    </form>`;
  return layout('Login - My Store', body, session.cart.length);
}

function accountPage(session) {
  const body = `
    <div class="page-header"><h1>Your Account</h1></div>
    <p>Welcome back, <strong>${session.user || 'Customer'}</strong>!</p>
    <ul>
      <li><a href="/en/order-history">Order history</a></li>
      <li><a href="/en/address">Addresses</a></li>
      <li><a href="/en/logout">Sign out</a></li>
    </ul>`;
  return layout('My Account - My Store', body, session.cart.length);
}

function registrationPage(session) {
  const body = `
    <h1>Create an account</h1>
    <form method="post" action="/en/registration/submit">
      <label>First name</label>
      <input type="text" name="firstname" />
      <label>Last name</label>
      <input type="text" name="lastname" />
      <label>Email address</label>
      <input type="email" name="email" />
      <label>Password</label>
      <input type="password" name="password" />
      <label>Birthdate</label>
      <input type="date" name="birthday" />
      <br/><br/>
      <div class="form-footer">
        <button type="submit" class="btn" data-link-action="save-customer">Save</button>
      </div>
    </form>`;
  return layout('Registration - My Store', body, session.cart.length);
}

// ── Server ─────────────────────────────────────────────────────────────────

const server = http.createServer((req, res) => {
  const { sid, data: session } = getSession(req);
  const { pathname, query } = parseUrl(req.url, true);

  // Serve a placeholder product image
  if (pathname.startsWith('/img/')) {
    res.setHeader('Content-Type', 'image/svg+xml');
    setCookie(res, 'sid', sid);
    res.end(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">
      <rect width="200" height="200" fill="#e0e0e0"/>
      <text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="#999" font-size="16">Product</text>
    </svg>`);
    return;
  }

  // POST handlers
  if (req.method === 'POST') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      const params = parseQs(body);

      if (pathname === '/en/cart/add') {
        const { slug, price, name } = params;
        const existing = session.cart.find(i => i.slug === slug);
        if (existing) {
          existing.qty += 1;
        } else {
          session.cart.push({ slug, price, name, qty: 1 });
        }
        setCookie(res, 'sid', sid);
        res.writeHead(302, { Location: `/en/accessories/${slug}.html` });
        res.end();

      } else if (pathname === '/en/cart/remove') {
        const idx = parseInt(params.index);
        session.cart.splice(idx, 1);
        setCookie(res, 'sid', sid);
        res.writeHead(302, { Location: '/en/cart' });
        res.end();

      } else if (pathname === '/en/login/submit') {
        const { email, password } = params;
        if (email === 'pub@prestashop.com' && password === 'prestashop_demo') {
          session.loggedIn = true;
          session.user = 'John DOE';
          setCookie(res, 'sid', sid);
          res.writeHead(302, { Location: '/en/my-account' });
          res.end();
        } else {
          setCookie(res, 'sid', sid);
          res.writeHead(200, { 'Content-Type': 'text/html' });
          res.end(loginPage(session, 'Authentication failed. Please try again.'));
        }

      } else {
        res.writeHead(404);
        res.end('Not found');
      }
    });
    return;
  }

  // GET handlers
  res.setHeader('Content-Type', 'text/html');
  setCookie(res, 'sid', sid);

  let html = '';

  if (pathname === '/' || pathname === '/en' || pathname === '/en/') {
    html = homePage(session);
  } else if (pathname === '/en/clothes' || pathname === '/en/clothes/') {
    html = categoryPage(session, 'clothes');
  } else if (pathname === '/en/accessories' || pathname === '/en/accessories/') {
    html = categoryPage(session, 'accessories');
  } else if (pathname === '/en/art' || pathname === '/en/art/') {
    html = categoryPage(session, 'art');
  } else if (pathname === '/en/search') {
    html = searchPage(session, query.s || '');
  } else if (pathname.match(/^\/en\/[^/]+\/.+\.html$/)) {
    const slug = pathname.split('/').pop().replace('.html', '');
    html = productDetailPage(session, slug);
  } else if (pathname === '/en/cart') {
    html = cartPage(session);
  } else if (pathname === '/en/order' || pathname === '/en/checkout') {
    html = checkoutPage(session);
  } else if (pathname === '/en/login') {
    html = loginPage(session);
  } else if (pathname === '/en/my-account') {
    html = accountPage(session);
  } else if (pathname === '/en/registration') {
    html = registrationPage(session);
  } else {
    res.writeHead(404);
    res.end(`<html><body><h1>404 Not Found</h1><p>${pathname}</p></body></html>`);
    return;
  }

  res.writeHead(200);
  res.end(html);
});

server.listen(PORT, () => {
  console.log(`Mock PrestaShop server running at http://localhost:${PORT}`);
  console.log('Press Ctrl+C to stop.');
});
