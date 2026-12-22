
const articleGrid = document.getElementById("article-grid");
const searchInput = document.getElementById("article-search");
const typeFilter = document.getElementById("type-filter");

function renderArticles() {
  if (!articleGrid || typeof articles === "undefined") return;

  const searchTerm = searchInput.value.toLowerCase().trim();
  const selectedType = typeFilter.value;

  const filteredArticles = articles
    .filter(article => {
      const searchableText = [
        article.title,
        article.description,
        article.source,
        article.category
      ].join(" ").toLowerCase();

      const matchesSearch = searchableText.includes(searchTerm);
      const matchesType =
        selectedType === "all" || article.type === selectedType;

      return matchesSearch && matchesType;
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  articleGrid.innerHTML = "";

  if (filteredArticles.length === 0) {
    articleGrid.innerHTML =
      '<p class="empty-message">No stories found. Try another search.</p>';
    return;
  }

  filteredArticles.forEach(article => {
    const card = document.createElement("article");
    card.className = "article-card";

    const meta = document.createElement("p");
    meta.className = "article-meta";
    meta.textContent =
      `${article.category} · ${article.displayDate}`;

    const heading = document.createElement("h3");
    heading.textContent = article.title;

    const description = document.createElement("p");
    description.className = "article-description";
    description.textContent = article.description;

    const source = document.createElement("p");
    source.className = "article-source";
    source.textContent =
      `${article.source} · ${article.type}`;

    card.append(meta, heading, description, source);

    if (article.url && article.url !== "#") {
      const link = document.createElement("a");
      link.href = article.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", `Read ${article.title}`);

      link.append(heading.cloneNode(true));
      card.replaceChild(link, heading);
    }

    articleGrid.appendChild(card);
  });
}

if (articleGrid && searchInput && typeFilter) {
  searchInput.addEventListener("input", renderArticles);
  typeFilter.addEventListener("change", renderArticles);
  renderArticles();
}

// Hide the navigation while scrolling down.
// Bring it back when the reader scrolls up.
const header = document.querySelector(".site-header");

let previousScrollPosition = window.scrollY;

window.addEventListener("scroll", () => {
  const currentScrollPosition = window.scrollY;

  if (currentScrollPosition < 80) {
    header.classList.remove("header-hidden");
  } else if (currentScrollPosition > previousScrollPosition) {
    header.classList.add("header-hidden");
  } else {
    header.classList.remove("header-hidden");
  }

  previousScrollPosition = currentScrollPosition;
}, { passive: true });

// Reveal sections as the reader scrolls.
const revealElements = document.querySelectorAll(
  ".intro-section, .reporting-section, .photography-section, .subscribe-section, .contact-section"
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
  });
}
