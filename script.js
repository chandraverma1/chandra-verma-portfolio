
const articleGrid = document.getElementById("article-grid");
const searchInput = document.getElementById("article-search");
const typeFilter = document.getElementById("type-filter");

function renderArticles() {
  if (!articleGrid || typeof articles === "undefined") return;

  const searchTerm = searchInput
    ? searchInput.value.toLowerCase().trim()
    : "";

  const selectedType = typeFilter ? typeFilter.value : "all";

  const filteredArticles = articles
    .filter(article => {
      const searchableText = [
        article.title,
        article.description,
        article.source,
        article.category,
        article.type
      ].join(" ").toLowerCase();

      const matchesSearch = searchableText.includes(searchTerm);

      const matchesType =
        selectedType === "all" ||
        article.type.toLowerCase() === selectedType.toLowerCase();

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
    card.className = article.featured
      ? "article-card article-featured"
      : "article-card";

    // Article photograph
    if (article.image) {
      const image = document.createElement("img");
      image.className = "article-image";
      image.src = article.image;
      image.alt = article.imageAlt || `Photograph accompanying ${article.title}`;
      image.loading = "lazy";

      image.addEventListener("error", () => {
        image.remove();
      });

      card.appendChild(image);
    }

    // Article category and date
    const meta = document.createElement("p");
    meta.className = "article-meta";
    meta.textContent =
      `${article.category} · ${article.displayDate}`;

    // Article heading
    const heading = document.createElement("h3");
    heading.textContent = article.title;

    // Description
    const description = document.createElement("p");
    description.className = "article-description";
    description.textContent = article.description;

    // Publication and article type
    const source = document.createElement("p");
    source.className = "article-source";
    source.textContent =
      `${article.source} · ${article.type}`;

    card.append(meta, heading, description, source);

    // Make the whole card clickable
    if (article.url && article.url !== "#") {
      const link = document.createElement("a");
      link.className = "article-card-link";
      link.href = article.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", `Read ${article.title}`);

      while (card.firstChild) {
        link.appendChild(card.firstChild);
      }

      card.appendChild(link);
    }

    articleGrid.appendChild(card);
  });
}

if (articleGrid) {
  if (searchInput) {
    searchInput.addEventListener("input", renderArticles);
  }

  if (typeFilter) {
    typeFilter.addEventListener("change", renderArticles);
  }

  renderArticles();
}

// Hide navigation while scrolling down.
// Reveal it when scrolling up.
const header = document.querySelector(".site-header");

let previousScrollPosition = window.scrollY;

if (header) {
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
}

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
