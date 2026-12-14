// AI-assisted (ChatGPT), checked by me: product loading, filtering and rendering.
let allProducts = [];
let activeCategory = "All";

const searchInput = document.getElementById("search-input");
const filterButtons = document.getElementById("filter-buttons");
const productGrid = document.getElementById("product-grid");
const resultCount = document.getElementById("result-count");
const statusMessage = document.getElementById("status");

function formatPrice(price) {
  return Number(price).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR"
  });
}

function renderProducts() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const filteredProducts = allProducts.filter((product) => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  resultCount.textContent = `Showing ${filteredProducts.length} of ${allProducts.length} products`;
  productGrid.replaceChildren();

  if (filteredProducts.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-state";
    emptyMessage.textContent = "No products match your search.";
    productGrid.appendChild(emptyMessage);
    return;
  }

  filteredProducts.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const image = document.createElement("img");
    image.src = `https://placehold.co/300x200?text=${encodeURIComponent(product.id)}`;
    image.alt = product.name;
    image.loading = "lazy";

    const info = document.createElement("div");
    info.className = "product-info";

    const category = document.createElement("p");
    category.className = "product-category";
    category.textContent = product.category;

    const name = document.createElement("h3");
    name.textContent = product.name;

    const bottom = document.createElement("div");
    bottom.className = "product-bottom";

    const price = document.createElement("span");
    price.className = "product-price";
    price.textContent = formatPrice(product.price);

    const addButton = document.createElement("button");
    addButton.type = "button";
    addButton.className = "add-button";
    addButton.textContent = "Add to cart";
    addButton.disabled = !product.inStock;
    addButton.addEventListener("click", () => addToCart(product));

    bottom.append(price, addButton);
    info.append(category, name);

    if (!product.inStock) {
      const stock = document.createElement("p");
      stock.className = "stock-label";
      stock.textContent = "Out of stock";
      info.appendChild(stock);
    }

    info.appendChild(bottom);
    card.append(image, info);
    productGrid.appendChild(card);
  });
}

async function loadProducts() {
  statusMessage.textContent = "Loading products…";
  try {
    const response = await fetch("data/products.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    allProducts = await response.json();
    statusMessage.textContent = "";
    renderProducts();
  } catch (error) {
    console.error("Could not load products:", error);
    statusMessage.textContent = "Sorry, products could not be loaded. Please refresh.";
    resultCount.textContent = "Showing 0 of 0 products";
  }
}

searchInput.addEventListener("input", renderProducts);

filterButtons.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;

  activeCategory = button.dataset.category;
  filterButtons.querySelectorAll("button[data-category]").forEach((item) => {
    item.setAttribute("aria-pressed", String(item === button));
  });
  renderProducts();
});

loadProducts();
