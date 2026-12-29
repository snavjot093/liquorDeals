# Pour & Save

A lightweight, mobile-first liquor deals storefront built with plain HTML, CSS, and JavaScript. It has no build step or runtime dependencies, so it can be deployed directly to Firebase Hosting, GitHub Pages, or any static web host.

The [Combo Deals](combo-deals.html) page reads from `deals.json` and creates two-bottle bundles from the current inventory. Bundle prices use `price` as cost and `sellPrice` as the regular selling price, with a minimum 25% gross margin enforced for every displayed bundle.

## Run locally

Open `index.html` in a browser, or serve the folder with any static file server:

```bash
python3 -m http.server 8000
```

Update the sample deal data in `app.js` to match the shop's inventory and prices.
