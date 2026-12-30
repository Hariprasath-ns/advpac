# Grozo Grocery Shop

Grozo is a beginner-friendly grocery shop project made with React, JavaScript, CSS, Axios, and JSON Server. The app includes sign up and sign in, product search and category filtering, a shopping cart, order history, profile editing, and product create, read, update, and delete features.

## Run the application

Install dependencies once with `npm install` if they are not already installed. Start the database API and frontend in two terminals from this folder:

```sh
npm run server
```

```sh
npm run dev
```

The JSON Server API is available at `http://localhost:5000/products`. The Vite development server prints its local URL in the terminal.

To make a production build, run `npm run build`. To check the code with ESLint, run `npm run lint`.

## How the project is organized

- `src/main.jsx` starts the React app.
- `src/App.jsx` stores the main app data and decides which page to show.
- `src/components/LoginSignup.jsx` contains the sign-in and sign-up forms.
- `src/components/Header.jsx` shows the navigation and cart count.
- `src/components/Home.jsx` shows the welcome page.
- `src/components/ProductList.jsx` searches and filters products.
- `src/components/ProductCard.jsx` displays one product.
- `src/components/Cart.jsx` shows cart items, quantities, and total.
- `src/components/Orders.jsx` shows a user's past orders.
- `src/components/Profile.jsx` lets a user update their details.
- `src/components/ProductForm.jsx` adds a product.
- `src/components/ProductTable.jsx` lists products with edit and delete buttons.
- `src/components/EditPopup.jsx` edits a product.
- `src/components/SuccessPopup.jsx` shows a success message.
- `src/components/Footer.jsx` shows the page footer.
- `src/App.css` styles the pages; `src/index.css` contains basic styles shared by the whole app.

Product, user, and order data are stored in `db.json`. The existing `users` collection is preserved alongside the sample `products` collection.

This is a local college-project demo, not production authentication. JSON Server stores demo account details (including passwords) in `db.json`; do not enter a real password or deploy it as-is.

## A simple way to learn the project

1. Start with `src/main.jsx` and `src/App.jsx` to see how components are displayed.
2. Open a component in `src/components` to see its HTML-like JSX and props.
3. Look for `useState` when a component needs to remember something, such as a form value or cart item.
4. Look for `useEffect` in `src/App.jsx` to see how the product list is loaded.
5. Follow the Axios calls in `src/App.jsx` to see how the app reads and changes data in JSON Server.
6. Change a small CSS rule in `src/App.css`, then save and see the page update in the browser.

The CSS uses basic colors, borders, Flexbox, Grid, and two mobile media queries. It avoids styling frameworks and complicated effects so the rules are easier to follow.
