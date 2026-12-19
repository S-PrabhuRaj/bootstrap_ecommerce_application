const products = [
  { id: 1, name: "Wireless Headphones", price: 79, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80" },
  { id: 2, name: "Classic Watch", price: 120, img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80" },
  { id: 3, name: "Running Shoes", price: 95, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80" },
  { id: 4, name: "Backpack", price: 65, img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80" }
];

let cart = [];

function renderProducts() {
  const list = document.getElementById("productList");
  list.innerHTML = products.map(p => `
    <div class="col-sm-6 col-md-3">
      <div class="card h-100">
        <img src="${p.img}" class="card-img-top product-img" alt="${p.name}">
        <div class="card-body d-flex flex-column">
          <h6 class="card-title">${p.name}</h6>
          <p class="fw-bold mt-auto">$${p.price.toFixed(2)}</p>
          <button class="btn btn-primary btn-sm" onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join("");
}

function addToCart(id) {
  const item = cart.find(i => i.id === id);
  if (item) item.qty += 1;
  else cart.push({ id, qty: 1 });
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  renderCart();
}

function renderCart() {
  const itemsEl = document.getElementById("cartItems");
  const countEl = document.getElementById("cartCount");
  const totalEl = document.getElementById("cartTotal");

  countEl.textContent = cart.reduce((sum, i) => sum + i.qty, 0);

  if (cart.length === 0) {
    itemsEl.innerHTML = `<p class="text-muted">Cart is empty.</p>`;
    totalEl.textContent = "$0.00";
    return;
  }

  let total = 0;
  itemsEl.innerHTML = cart.map(i => {
    const p = products.find(prod => prod.id === i.id);
    total += p.price * i.qty;
    return `
      <div class="d-flex justify-content-between align-items-center border-bottom py-2">
        <div>
          <div class="fw-semibold small">${p.name}</div>
          <small class="text-muted">$${p.price} × ${i.qty}</small>
        </div>
        <button class="btn btn-sm btn-outline-danger" onclick="removeFromCart(${p.id})">Remove</button>
      </div>
    `;
  }).join("");

  totalEl.textContent = `$${total.toFixed(2)}`;
}

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) return;
  alert("Order placed!");
  cart = [];
  renderCart();
});

renderProducts();
renderCart();
