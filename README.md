# Voltforge — PC components store (demo)

A mock storefront for PC components, built with plain HTML, CSS and JavaScript. There is no build step and no backend.

## Run it

Open `index.html` in a browser, or serve the folder:

```
npx serve .
```

## Features

- Catalog of 25 products across 8 categories (processors, graphics cards, motherboards, memory, storage, power supplies, cases, cooling)
- Category filters, live search and sorting
- Product detail dialog with specs
- Cart drawer with quantities, stock limits, shipping and tax, saved in `localStorage`
- Mock checkout with an order confirmation

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure |
| `styles.css` | Styling and responsive layout |
| `products.js` | Product catalog data |
| `app.js` | Rendering, filters, cart and checkout logic |

## Note

This is a demo. Prices, ratings and stock levels are fictional, and no orders or payments are processed. Product names are trademarks of their respective owners.
