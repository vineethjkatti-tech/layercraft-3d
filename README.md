# LayerCraft 3D

Single-page React storefront for **LayerCraft 3D**, a Bengaluru-based 3D printing studio. The app includes the ready-to-ship catalogue, custom `.stl` quoting with a live 3D preview, cart, customer accounts, and an admin pricing/product console.

## Tech stack

- React 18 + Vite 5
- Tailwind CSS 3
- lucide-react icons
- Vitest for unit tests

## Getting started

```bash
npm install
npm run dev      # start Vite dev server
npm run build    # production build
npm run preview  # preview production build
npm test         # run Vitest unit tests
```

## Features

- **Catalogue** — category/material filters, search, product detail with material and colour variants, and cart.
- **Custom `.stl` printing** — Binary/ASCII STL parsing, bounding-box dimensions, volume estimate, interactive canvas 3D viewer (drag to rotate, scroll to zoom), and instant pricing from the admin pricing matrix.
- **Cart drawer** — quantity controls, item removal, subtotal, and demo order placement.
- **Customer accounts** — local signup/login with captcha, profile editing, and shipping address book.
- **Admin console** — editable pricing matrix (shipping, electricity, wastage, markup, material costs/speeds, infill time factors) and catalogue product manager (add/delete products, photos, video/YouTube links, material variants, colours, price adjustments, stock).
- **Themes** — five built-in themes (Cyan Dark, Light Slate, Warm Dark, Royal Indigo, Lavender Dawn).

## Project structure

```
src/
  App.jsx                      # layout + view switching
  main.jsx                     # app entry point
  index.css                    # Tailwind entry
  data/
    constants.js               # materials, colours, default pricing, sample products, themes
  store/
    ShopContext.jsx            # shared app state and actions
  lib/
    pricing.js                 # STL quote calculation + tests
    stl.js                     # Binary/ASCII STL parser + tests
    storage.js                 # localStorage load/save + schema normalisation + tests
    products.js                # product helper functions + tests
  components/
    layout/ Header, NavBar, Toast
    catalogue/ ProductCard
    custom/ StlViewer
    cart/ CartDrawer
    admin/ PricingConfigPanel, ProductManagerPanel
  views/
    AboutView, ContactView, CatalogueView, ProductDetailView,
    CustomStlView, LoginView, AdminView
```

## Data persistence

This is a front-end prototype with no backend: products, pricing configuration, and registered accounts are stored in `localStorage` under `layercraft_products`, `layercraft_pricing_config`, and `layercraft_users`. Uploaded product photos are stored as data URLs (capped at 1.5 MB per image) and `.stl` files are parsed entirely in the browser.
