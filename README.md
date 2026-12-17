# b640-csp3-sabaddin-bayla

Capstone 3 Fullstack Application Overview

**Team Members:**
1. Mikhael Justine Bayla
2. Al-Kaizem Sabaddin

**User credentials:**

Admin User:
```json
"email": "admin@mail.com",
"password": "admin123"
```

Dummy Customer:
```json
"email": "customer@mail.com",
"password": "customer123"
```

---

## DRIP — Streetwear E-Commerce Store

> Small-batch urban streetwear, built for the pavement.

DRIP is a full-stack e-commerce web app for a fictional Los Angeles streetwear label that sells heavyweight, limited-run pieces in numbered "drops." Customers can browse the catalog, add items to a cart with sizes, check out with shipping and delivery options, and track their order history. Admins get a separate dashboard to manage products, orders and users.

Built as **Capstone 3** for the Zuitt Coding Bootcamp (Batch 640) by **Mikhael Justine Bayla** and **Al-Kaizem Sabaddin**.

---

## Table of Contents

1. [Features](#features)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Getting Started](#getting-started)
5. [Frontend Routes](#frontend-routes)
6. [API Reference](#api-reference)
7. [Data Models](#data-models)
8. [Business Rules](#business-rules)
9. [Test Accounts](#test-accounts)
10. [Known Limitations](#known-limitations)
11. [Credits](#credits)

---

## Features

### Customer side

**Accounts and sign-in**
- Register with first name, last name, 11-digit mobile number, email and password (minimum 8 characters)
- Log in with email and password, or with **Google Sign-In**
- Account page for editing your name and mobile number
- Change your password (current password required). Accounts created with Google can **set** a password so they can also log in by email
- After login, admins go to the dashboard and members go to the shop

**Shopping**
- **Home:** hero banner and four "Trending Pieces"
- **Shop:** full catalog with
  - search by product name
  - category and size (S / M / L / XL) filters
  - min / max price range
  - sorting by newest, price (low → high, high → low) or name (A–Z)
  - pagination at 9 products per page
- **New Drops:** Drop 04 campaign page with a release schedule and the four newest products, plus quick add to cart
- **Product detail:** large image, price, description, size selector, quantity picker, and product details / shipping & returns sections

**Cart and checkout**
- Each size of the same product is its own cart line
- Change quantities, remove single items or clear the whole cart
- Live cart count badge in the header on every page
- Checkout with:
  - international shipping address (37 countries)
  - delivery method: **Standard** (free, 5–10 days) or **Express** (₱480, 2–4 days)
  - card payment form. Only the **last 4 digits** and expiry are saved, never the full card number or CVC

**Orders**
- **My Orders** page lists your orders, newest first, with status, item count and total
- Expand an order to see its items (size, quantity, subtotal), shipping address, delivery method and payment card

**About**
- Brand story, studio stats, construction standards, and the flagship showroom (777 S Alameda St, DTLA) with an embedded Google Map

### Admin side

Only admin accounts can open the admin dashboard (`/admin`). It has a sidebar with four tabs:

| Tab | What it does |
|---|---|
| **Dashboard** | Total sales, order count, product count (with active count) and unique buyers; a weekly revenue bar chart (Mon–Sun); the 5 most recent orders |
| **Products** | View all products, including archived ones; **create** and **edit** products (name, price, category, image URL, description, sizes); **archive** / **activate** |
| **Orders** | View every order with customer and location. Open an order to see full details, **change its status** (Pending → Accepted → Shipped → Delivered, or Cancelled), **add internal admin notes**, or **delete** it |
| **Users** | View all registered users with search and an All / Admins / Members filter; **promote a member to admin** (asks for confirmation first) |

Admins can't use the cart, checkout or My Orders. The API blocks those actions for admin accounts.

---

## Tech Stack

### Frontend (`/client`)

| Tool | Used for |
|---|---|
| [Vue 3](https://vuejs.org/) (Composition API, `<script setup>`) | UI framework |
| [Vite](https://vitejs.dev/) | Dev server and build tool |
| [Vue Router](https://router.vuejs.org/) | Page routing |
| [Pinia](https://pinia.vuejs.org/) | State management (`global`, `cart`, `products` stores) |
| [Axios](https://axios-http.com/) | API requests (`src/api/axios.js`) |
| [Bootstrap 5](https://getbootstrap.com/) | Grid, utilities and modals |
| [Notyf](https://github.com/caroso1222/notyf) | Toast notifications |
| [vue3-google-login](https://www.npmjs.com/package/vue3-google-login) | Google Sign-In button |
| Google Fonts: Anton, Commissioner, Reddit Mono; Material Symbols | Typography and icons |

### Backend (`/server`)

| Tool | Used for |
|---|---|
| [Node.js](https://nodejs.org/) + [Express](https://expressjs.com/) | REST API |
| [MongoDB](https://www.mongodb.com/) + [Mongoose](https://mongoosejs.com/) | Database and models |
| [bcryptjs](https://www.npmjs.com/package/bcryptjs) | Password hashing |
| JSON Web Tokens | Auth tokens (`verify` / `verifyAdmin` middleware) |
| [google-auth-library](https://www.npmjs.com/package/google-auth-library) | Verifying Google ID tokens |

---

## Project Structure

```
b640-csp3-sabaddin-bayla/
├── client/                         # Vue 3 frontend
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js            # Axios instance (base URL + auth header)
│   │   ├── assets/css/
│   │   │   ├── main.css            # Global styles
│   │   │   └── pages/              # One stylesheet per page (home.css, about.css, orderspage.css, ...)
│   │   ├── components/admin/       # Admin dashboard components
│   │   │   ├── CreateProduct.vue
│   │   │   ├── EditProduct.vue
│   │   │   ├── RetrieveProduct.vue
│   │   │   ├── OrderDetailModal.vue
│   │   │   └── UserManagement.vue
│   │   ├── pages/
│   │   │   ├── HomePage.vue
│   │   │   ├── ProductsCatalogPage.vue
│   │   │   ├── ProductDetailPage.vue
│   │   │   ├── NewDropsPage.vue
│   │   │   ├── AboutPage.vue
│   │   │   ├── CartPage.vue
│   │   │   ├── CheckoutPage.vue
│   │   │   ├── AccountPage.vue
│   │   │   ├── OrdersPage.vue
│   │   │   ├── LoginPage.vue
│   │   │   ├── RegisterPage.vue
│   │   │   ├── LogoutPage.vue
│   │   │   └── admin/
│   │   │       └── AdminDashboard.vue
│   │   ├── router/index.js         # Route definitions
│   │   ├── stores/                 # Pinia stores (global, cart, products)
│   │   ├── App.vue
│   │   └── main.js                 # App entry: plugins + CSS imports
│   └── package.json
│
└── server/                         # Express API
    ├── controllers/                # user.js, product.js, cart.js, order.js
    ├── models/                     # User.js, Product.js, Cart.js, Order.js
    ├── routes/                     # user.js, product.js, cart.js, order.js
    ├── auth.js                     # JWT create/verify, verifyAdmin, errorHandler
    ├── index.js                    # Server entry point
    └── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** 18 or newer, and npm
- A **MongoDB** database (local or MongoDB Atlas)
- A **Google Cloud OAuth Client ID**, only needed for Google Sign-In

### 1. Clone the repository

```bash
git clone <repository-url>
cd b640-csp3-sabaddin-bayla
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file in `server/`:

```env
PORT=4000
MONGODB_STRING=<your MongoDB connection string>
JWT_SECRET_KEY=<any long random string>
GOOGLE_CLIENT_ID=<your Google OAuth client ID>
```

> Match these variable names to what `index.js` and `auth.js` read. Only `GOOGLE_CLIENT_ID` is fixed by the code shown here.

Start the API:

```bash
npm start        # or: node index.js / nodemon index.js
```

The API runs on **http://localhost:4000**.

### 3. Set up the frontend

Open a second terminal:

```bash
cd client
npm install
```

Create a `.env` file in `client/`:

```env
VITE_GOOGLE_CLIENT_ID=<the same Google OAuth client ID>
```

> If `src/api/axios.js` reads its base URL from an env variable (for example `VITE_API_URL`), add that here as well. Otherwise it points to `http://localhost:4000`.

Start the dev server:

```bash
npm run dev
```

Open **http://localhost:5173** in your browser.

### 4. Create your first admin

Every new account starts as a **member**. To get your first admin:

1. Register an account through the site.
2. In MongoDB, set that user's `isAdmin` field to `true`.
3. Log in again. You'll go straight to `/admin`, and from the **Users** tab you can promote other accounts without touching the database.

---

## Frontend Routes

| Path | Page | Access |
|---|---|---|
| `/` | Home | Everyone |
| `/products` | Shop / catalog | Everyone |
| `/products/:productId` | Product detail | Everyone |
| `/new-drops` | Drop 04 campaign | Everyone |
| `/about` | Brand story + flagship map | Everyone |
| `/login` | Sign in (email or Google) | Everyone |
| `/register` | Create account | Everyone |
| `/logout` | Clears the session | Everyone |
| `/cart` | Shopping bag | Logged-in members |
| `/checkout` | Shipping, delivery and payment | Logged-in members |
| `/account` | Profile and password | Logged-in users |
| `/orders` | My order history | Logged-in members |
| `/admin` | Admin dashboard (Dashboard / Products / Orders / Users) | Admins |

Pages that need a login send logged-out visitors to `/login`. Admin-only data is protected by the API, which returns `403` for non-admins.

---

## API Reference

**Base URL:** `http://localhost:4000`

Protected endpoints need the JWT from `/users/login` or `/users/google-login`:

```
Authorization: Bearer <access token>
```

**Access levels used below:**
- **Public:** no token needed
- **User:** any logged-in account
- **Member:** logged-in, **non-admin** accounts only (admins get `403`)
- **Admin:** `isAdmin: true` only

### Users — `/users`

| Method | Endpoint | Access | Body | Description |
|---|---|---|---|---|
| `POST` | `/users/check-email` | Public | `{ email }` | Returns `{ exists: true \| false }` |
| `POST` | `/users/register` | Public | `{ firstName, lastName, email, mobileNo, password }` | Creates a member account. Password needs 8+ characters, the mobile number exactly 11 digits. `409` if the email is taken |
| `POST` | `/users/login` | Public | `{ email, password }` | Returns `{ access }` (JWT). `404` if the user isn't found, `401` for a wrong password or a Google-only account |
| `POST` | `/users/google-login` | Public | `{ credential }` | Verifies a Google ID token, creates or links the account, and returns `{ access, user }` |
| `GET` | `/users/details` | User | — | Returns your profile (no password) plus `hasPassword` |
| `PATCH` | `/users/update-profile` | User | `{ firstName, lastName, mobileNo? }` | Updates your name and mobile number |
| `PATCH` | `/users/update-password` | User | `{ currentPassword, newPassword }` | Changes your password. Google-only accounts can omit `currentPassword` to **set** a first password |
| `GET` | `/users/all` | Admin | — | Lists all users, newest first, without passwords |
| `PATCH` | `/users/:id/set-as-admin` | Admin | — | Promotes a user to admin |

### Products — `/products`

| Method | Endpoint | Access | Body | Description |
|---|---|---|---|---|
| `POST` | `/products` | Admin | `{ name, description, price, image?, category?, sizes? }` | Creates a product. `409` if the name already exists |
| `GET` | `/products/all` | Admin | — | All products, including archived ones |
| `GET` | `/products/active` | Public | — | Active products only |
| `GET` | `/products/:productId` | Public | — | A single product |
| `POST` | `/products/search-by-name` | Public | `{ name }` | Case-insensitive name search (active products only) |
| `POST` | `/products/search-by-price` | Public | `{ minPrice?, maxPrice? }` | Price range search (active products only) |
| `PATCH` | `/products/:productId/update` | Admin | `{ name, description, price, image, category, sizes }` | Updates a product |
| `PATCH` | `/products/:productId/archive` | Admin | — | Sets `isActive: false` (hidden from the shop) |
| `PATCH` | `/products/:productId/activate` | Admin | — | Sets `isActive: true` |

### Cart — `/cart`

| Method | Endpoint | Access | Body | Description |
|---|---|---|---|---|
| `GET` | `/cart/get-cart` | Member | — | Returns your cart with product details populated. `404` if you don't have a cart yet |
| `POST` | `/cart/add-to-cart` | Member | `{ productId, quantity, size? }` | Adds an item. The same product **and** size increases the quantity; a different size adds a new line |
| `PATCH` | `/cart/update-cart-quantity` | Member | `{ productId, quantity, size? }` | Sets a line's quantity (minimum 1) |
| `PATCH` | `/cart/:productId/remove-from-cart` | Member | — | Removes a line. Add `?size=M` to remove a specific size |
| `PUT` | `/cart/clear-cart` | Member | — | Empties the cart |

### Orders — `/orders`

| Method | Endpoint | Access | Body | Description |
|---|---|---|---|---|
| `POST` | `/orders/checkout` | Member | `{ shipping, payment, deliveryMethod }` | Turns your cart into an order and deletes the cart. See [Business Rules](#business-rules) |
| `GET` | `/orders/my-orders` | Member | — | Returns `{ orders }` (your orders, newest first) |
| `GET` | `/orders/all-orders` | Admin | — | Every order with customer and product details. `404` if there are none |
| `PATCH` | `/orders/:orderId/status` | Admin | `{ status }` | Sets the status: `Pending`, `Accepted`, `Shipped`, `Delivered` or `Cancelled` |
| `PATCH` | `/orders/:orderId/notes` | Admin | `{ adminNotes }` | Saves internal notes (never shown to customers) |
| `DELETE` | `/orders/:orderId` | Admin | — | Permanently deletes an order |

**Example checkout body:**

```json
{
  "shipping": {
    "firstName": "Maya",
    "lastName": "Chen",
    "street": "123 Rizal Ave",
    "city": "Makati",
    "region": "Metro Manila",
    "postalCode": "1200",
    "country": "Philippines"
  },
  "payment": { "cardLast4": "8841", "expiry": "09/29" },
  "deliveryMethod": "express"
}
```

---

## Data Models

### User

| Field | Type | Notes |
|---|---|---|
| `firstName` | String | Required |
| `lastName` | String | Required |
| `email` | String | Required, unique |
| `password` | String | bcrypt hash. `null` for Google-only accounts |
| `mobileNo` | String | 11 digits. Optional for Google accounts |
| `isAdmin` | Boolean | Default `false` |
| `googleId` | String | Set when the account signs in with Google |
| `createdAt` / `updatedAt` | Date | Automatic timestamps |

### Product

| Field | Type | Notes |
|---|---|---|
| `name` | String | Required, unique (checked by the API) |
| `description` | String | Required |
| `price` | Number | Required, in ₱ |
| `image` | String | URL. Defaults to a placeholder |
| `category` | String | Default `Uncategorized` |
| `sizes` | [String] | e.g. `["S", "M", "L", "XL"]` |
| `isActive` | Boolean | Default `true`. `false` = archived |
| `createdOn` | Date | Default now |

### Cart

| Field | Type | Notes |
|---|---|---|
| `userId` | ObjectId → User | Required, one cart per user |
| `cartItems` | Array | `{ productId → Product, quantity (min 1), size, subtotal }` |
| `totalPrice` | Number | Sum of item subtotals |

### Order

| Field | Type | Notes |
|---|---|---|
| `userId` | ObjectId → User | Required |
| `productsOrdered` | Array | `{ productId → Product, quantity, size, subtotal }`, copied from the cart |
| `totalPrice` | Number | Items plus the shipping fee |
| `shipping` | Object | `{ firstName, lastName, street, city, region, postalCode, country }` |
| `payment` | Object | `{ cardLast4, expiry }` only |
| `deliveryMethod` | String | `standard` (default) or `express` |
| `status` | String | Default `Pending` |
| `adminNotes` | String | Internal, admin-only |
| `orderedOn` | Date | Default now |

---

## Business Rules

- **Admins don't shop.** Admin accounts get `403` on every cart endpoint, checkout and `/orders/my-orders`.
- **Shipping fee.** Standard delivery is free; Express adds **₱480** to the order total. The server calculates this, not the browser.
- **Checkout** requires a non-empty cart. If you send a `shipping` object, all 7 address fields are required. A successful checkout **deletes the cart**.
- **Sizes split cart lines.** Adding the same product in a different size creates a separate line.
- **Order statuses** are limited to `Pending`, `Accepted`, `Shipped`, `Delivered` and `Cancelled`.
- **Archived products** disappear from the shop and can't be added to a cart, but they still show in past orders.
- **Card data:** only the last 4 digits and the expiry are sent to the server. The full card number and CVC never leave the browser.
- **Passwords** are hashed with bcrypt (10 salt rounds) and never returned by the API.

---

## Test Accounts

| Role | Email | Password |
|---|---|---|
| Admin | `admin@mail.com` | `admin123` |
| Customer | `customer@mail.com` | `customer123` |

---

## Known Limitations

- **No real payments.** Checkout is a mock; no payment gateway is connected.
- **No stock tracking.** Products have no inventory count, so items never sell out automatically.
- **Admin rights are one-way.** There's no endpoint to remove admin rights once given.
- **Client-side route protection only.** The `/admin` page has no router guard; a non-admin who opens it sees empty data because the API refuses every admin request.
- **Order prices are snapshots.** Each line's subtotal is saved at checkout and won't change if the product price changes later.
- **Some empty lists return `404`.** `/products/active`, `/products/all` and `/orders/all-orders` respond with `404` instead of an empty array when nothing is found; the frontend treats this as empty.
- **Prices are in Philippine pesos (₱)**, even though the brand is set in Los Angeles.

---

## Credits

- **Developers:** Mikhael Justine Bayla & Al-Kaizem Sabaddin, Zuitt Coding Bootcamp, Batch 640 (Capstone 3)
- **Product and editorial photos:** [Unsplash](https://unsplash.com/)
- **Fonts:** Anton, Commissioner, Reddit Mono ([Google Fonts](https://fonts.google.com/)); icons by [Material Symbols](https://fonts.google.com/icons)

> DRIP is a fictional brand made for educational purposes. The flagship address is used only to demonstrate the embedded map.
