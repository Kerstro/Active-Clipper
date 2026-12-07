/* Active Clipper landing page
 *
 * Microsoft Store link: after the app is certified, paste the live product URL
 * below. Every store link on the page is updated from this one value.
 *
 * Example: "https://apps.microsoft.com/detail/9NXXXXXXXXXX"
 */
const STORE_URL = "https://apps.microsoft.com/store/detail/9NK1WH5Z37TX?cid=DevShareMCLPCS";

const STORE_SEARCH_FALLBACK = "https://apps.microsoft.com/search?query=Active%20Clipper";

(function () {
  const header = document.querySelector("[data-header]");
  const updateHeader = () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 8);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  const links = document.querySelectorAll("[data-store-link]");
  if (links.length) {
    const target = STORE_URL.trim() || STORE_SEARCH_FALLBACK;
    links.forEach((link) => {
      link.href = target;
      if (!STORE_URL.trim()) {
        link.title = "Store search: replace STORE_URL in assets/app.js with the live product link.";
      }
    });
  }
})();
