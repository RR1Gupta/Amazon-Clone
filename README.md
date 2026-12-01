# ShopSphere — E-commerce Storefront UI

A responsive, front-end shopping storefront concept built with **HTML, CSS and vanilla JavaScript**. ShopSphere demonstrates a multi-section retail-style interface with product discovery areas, promotional content, navigation and a client-side product search.

<p align="center">
  <a href="https://amazon-clone-bv92.netlify.app/"><strong>View Live Demo</strong></a>
  ·
  <a href="https://github.com/RR1Gupta/Amazon-Clone"><strong>Source Code</strong></a>
</p>

> **Portfolio project:** This is an independent educational UI concept. It is not affiliated with or endorsed by Amazon or any other retailer. It does not provide real shopping, accounts, checkout, orders or payment processing.

## Live Demo

**https://amazon-clone-bv92.netlify.app/**

The site is hosted on Netlify and connected to this GitHub repository. Commits pushed to the connected production branch can trigger a new deployment through Netlify.

## Project Highlights

- Multi-section e-commerce storefront layout.
- Header with delivery label, search field and secondary navigation.
- Product discovery grids and promotional product sections.
- Client-side search across the demo product cards.
- Responsive styling for desktop, tablet and mobile screens.
- Keyboard support for search (Enter to search, Escape to clear) and Back to Top.
- Local product images and promotional media.

## Tech Stack

| Technology | Use |
|---|---|
| HTML5 | Page structure and content |
| CSS3 | Layout, styling, Flexbox, Grid and responsive media queries |
| JavaScript | Client-side search and small interface interactions |
| Font Awesome | Interface icons |
| Netlify | Static website hosting and continuous deployment |
| GitHub | Source control and project collaboration |

## Preview

Open the [live ShopSphere website](https://amazon-clone-bv92.netlify.app/) to explore the complete interface. The `images/` directory contains the local visual assets used by the storefront.

## Run Locally

No framework, package installation, build command or API key is required.

1. Clone the repository:

   ```bash
   git clone https://github.com/RR1Gupta/Amazon-Clone.git
   ```

2. Open the project folder:

   ```bash
   cd Amazon-Clone
   ```

3. Open `index.html` in a browser, or open the folder in Visual Studio Code and use the Live Server extension.

## Deployment (Netlify)

This is a static website. The repository includes `netlify.toml` with the publish directory set to the project root.

To connect or redeploy it:

1. Sign in to [Netlify](https://app.netlify.com/).
2. Choose **Add new project → Import an existing project**.
3. Connect GitHub and select `RR1Gupta/Amazon-Clone`.
4. Select the production branch (currently `main`).
5. Keep the publish directory as `.` and leave the build command empty.
6. Deploy. Netlify will provide the public `netlify.app` URL.

The current deployment is: **https://amazon-clone-bv92.netlify.app/**

## Repository Structure

```text
Amazon-Clone/
├── .gitignore
├── images/                 # Product, icon and promotional media assets
├── index.html              # Main storefront page
├── style.css               # Main styles and responsive rules
├── script.js               # Search and interface interactions
├── netlify.toml            # Netlify static-site configuration
└── README.md               # Project documentation
```

## Current Scope

This project focuses on front-end layout and interaction. Search filters the demo product cards already present in the page. Account, cart, product, navigation and promotional areas are illustrative interface elements; they are not connected to a backend, live inventory, user authentication, checkout or payment gateway.

## What I Practised

- Building a multi-section website with HTML.
- Styling complex page layouts with CSS.
- Making layouts adapt to different screen widths.
- Adding simple browser-side interactions with JavaScript.
- Managing source code with Git and GitHub.
- Deploying a static site using Netlify.

## Disclaimer

This is an independent student portfolio project created for learning and demonstration. It is not affiliated with, sponsored by, or endorsed by Amazon. Third-party names, logos and marks belong to their respective owners. No real transactions or collection of payment information take place.

## Author

**Riya Gupta**

- GitHub: [@RR1Gupta](https://github.com/RR1Gupta)
- Project repository: [Amazon-Clone](https://github.com/RR1Gupta/Amazon-Clone)
- Live demo: [ShopSphere on Netlify](https://amazon-clone-bv92.netlify.app/)
