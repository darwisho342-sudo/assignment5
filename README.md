# React Product Dashboard

A small Vite and React dashboard with a show/hide button and a controlled name input. The products are hard-coded in the list component.

## File organization

- `src/main.jsx` mounts the application.
- `src/App.jsx` owns the visibility and name state.
- `src/components/ProductList.jsx` maps the static products to components.
- `src/components/Product.jsx` displays a product using its title and price props.
- `src/components/Card.jsx` styles any content passed as children.
- `index.html` provides the root element and Vite entry point.

## Run locally

```sh
npm install
npm run dev
```

Use `npm run build` to create the production build in `dist`.

## Challenges

The main challenges were keeping the name input controlled and sharing the card layout without making it depend on product data. Both are handled with state in App and composition through children.
