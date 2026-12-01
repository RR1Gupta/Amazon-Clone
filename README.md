# ShopSphere — E-commerce Storefront UI

A responsive, front-end e-commerce storefront concept built with **HTML5, CSS3 and JavaScript**. The interface is inspired by familiar online shopping layouts and demonstrates navigation, product discovery sections, promotional content, horizontal product rails and a footer.

> **Project type:** Front-end portfolio demo  
> **Status:** Static website — no real accounts, checkout, orders, payments or retailer services are provided.

## Live Demo

**[Open ShopSphere](https://rr1gupta.github.io/Amazon-Clone/)**

If the link is not live yet, enable GitHub Pages once: open **Settings → Pages → Build and deployment → Source → GitHub Actions**. The included workflow deploys the site on every push to `main`.

## Preview

The live page is the best preview. The repository also contains the original product and promotional media in `images/`.

## Features

- Multi-section storefront layout with primary and secondary navigation
- Search field with client-side matching across visible product cards
- Product discovery grids and horizontally scrollable product collections
- Promotional product and video section
- Responsive layouts for desktop, tablet and mobile screens
- Keyboard support for search and the Back to Top control
- Clear educational-demo notice and accessible search status feedback

## Built With

- HTML5
- CSS3 (Flexbox, Grid, media queries)
- Vanilla JavaScript
- Font Awesome icons
- Local image and video assets

## Project Structure

```text
Amazon-Clone/
├── .github/
│   └── workflows/
│       └── pages.yml       # GitHub Pages deployment
├── images/                 # Product images, icons and demo video
├── index.html              # Storefront markup
├── style.css               # Styling and responsive layout
├── script.js               # Search and small UI interactions
└── README.md               # Project documentation
```

## Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/RR1Gupta/Amazon-Clone.git
   cd Amazon-Clone
   ```

2. Open `index.html` in your browser, or use the Live Server extension in VS Code.

No build step, package installation or API key is required.

## Deployment

This is a static website, so GitHub Pages is a suitable free hosting option.

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. Push changes to `main`; the workflow in `.github/workflows/pages.yml` builds and publishes the root website.
4. The published URL is **https://rr1gupta.github.io/Amazon-Clone/**.

## Scope and Limitations

This is a front-end learning project. Search filters the demo product cards already present on the page. Navigation links, account areas, cart, product prices and promotional content are illustrative UI only; they do not connect to a live store, inventory, user account, checkout or payment service.

## Learning Outcomes

- Structuring a multi-section website with semantic HTML
- Styling a complex storefront with CSS layout techniques
- Improving mobile usability with responsive media queries
- Adding lightweight client-side interactions with vanilla JavaScript
- Publishing a static website using GitHub Pages

## Disclaimer

This independent educational interface concept is not affiliated with, sponsored by, or endorsed by Amazon. Any third-party names, marks or references belong to their respective owners. The project does not process purchases or collect payment information.

## Author

**Riya Gupta**  
[GitHub](https://github.com/RR1Gupta)
