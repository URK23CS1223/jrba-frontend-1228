// AI-assisted (ChatGPT), checked by me: corrected cart operations and totals.
const cart = [];

function addToCart(product) {
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: Number(product.price),
      qty: 1
    });
  }
  renderCart();
}

function removeFromCart(id) {
  const index = cart.findIndex((item) => item.id === id);
  if (index !== -1) {
    cart.splice(index, 1);
  }
  renderCart();
}

function getCartTotal() {
  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    total += cart[i].price * cart[i].qty;
  }
  return total;
}

function renderCart() {
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const countElement = document.getElementById("cart-count");
  const totalElement = document.getElementById("cart-total");

  if (countElement) countElement.textContent = itemCount;
  if (totalElement) {
    totalElement.textContent = getCartTotal().toLocaleString("en-IN", {
      style: "currency",
      currency: "INR"
    });
  }
}
