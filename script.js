/* ShopSphere storefront interactions — educational demo only. */
(() => {
  "use strict";

  const searchInput = document.querySelector(".nav-search input");
  const searchButton = document.querySelector(".search-icon");
  const searchBar = document.querySelector(".nav-search");
  const productCards = [
    ...document.querySelectorAll(
      ".box1-img1, .box1-img2, .box1-img3, .box1-img4, " +
      ".scroll-products-card2, .women-video-img, .only-images-img"
    )
  ];

  if (searchInput && productCards.length) {
    const status = document.createElement("p");
    status.className = "search-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    status.hidden = true;
    searchBar.insertAdjacentElement("afterend", status);

    const runSearch = () => {
      const query = searchInput.value.trim().toLocaleLowerCase();
      let matches = 0;

      productCards.forEach((card) => {
        const text = (card.innerText || card.textContent || "").toLocaleLowerCase();
        const match = !query || text.includes(query);
        card.hidden = !match;
        if (match && query) matches += 1;
      });

      if (!query) {
        status.hidden = true;
        return;
      }

      status.hidden = false;
      status.textContent = matches
        ? `Showing ${matches} matching product item(s) for “${searchInput.value.trim()}”.`
        : `No products found for “${searchInput.value.trim()}”. Try another keyword.`;
      status.scrollIntoView({ behavior: "smooth", block: "nearest" });
    };

    searchButton?.addEventListener("click", runSearch);
    searchInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        runSearch();
      }
      if (event.key === "Escape") {
        searchInput.value = "";
        runSearch();
      }
    });
    searchInput.addEventListener("input", () => {
      if (!searchInput.value.trim()) runSearch();
    });
  }

  document.querySelector(".footer-starting-text")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  const backToTop = document.querySelector(".footer-starting-text");
  if (backToTop) {
    backToTop.setAttribute("role", "button");
    backToTop.setAttribute("tabindex", "0");
    backToTop.setAttribute("aria-label", "Back to top");
    backToTop.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }
})();
