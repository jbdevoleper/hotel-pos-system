const foodItems = [
  { id: 1, name: "Crispy Spring Rolls", price: 8.5, category: "starters", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80" },
  { id: 2, name: "Chicken Satay", price: 12.0, category: "starters", image: "https://th.bing.com/th/id/OIP.8OKMIwwDp2go9w5k2UqNYgHaHa?w=203&h=203&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
  { id: 3, name: "Garlic Butter Prawns", price: 14.5, category: "starters", image: "https://th.bing.com/th/id/OIP.Z9Eko6RrsQGk3C-3Lx4cuAHaJQ?w=203&h=254&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
  { id: 4, name: "Truffle Mushroom Pasta", price: 22.0, category: "main", image: "https://images.unsplash.com/photo-1473093226795-af9932fe5856?w=500&q=80" },
  { id: 5, name: "Grilled Ribeye Steak", price: 34.0, category: "main", image: "https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=500&q=80" },
  { id: 6, name: "Salmon Teriyaki", price: 26.5, category: "main", image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&q=80" },
  { id: 7, name: "Classic Mojito", price: 10.0, category: "drinks", image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=500&q=80" },
  { id: 8, name: "Berry Smoothie", price: 8.0, category: "drinks", image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=500&q=80" },
  { id: 9, name: "Iced Latte", price: 6.5, category: "drinks", image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500&q=80" },
  { id: 10, name: "Belgian Waffle", price: 12.5, category: "icecreams", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500&q=80" },
  { id: 11, name: "Sundae Delight", price: 9.0, category: "icecreams", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&q=80" },
  { id: 12, name: "Matcha Gelato", price: 7.5, category: "icecreams", image: "https://th.bing.com/th/id/OIP.zwmre2upU7MOKwnM_sE6rwHaHa?w=197&h=191&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
  { id: 13, name: "Vegetable Tempura", price: 9.5, category: "starters", image: "https://th.bing.com/th/id/OIP.nkPX796y6_MHc-SlkhiVRQHaE7?w=203&h=135&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
  { id: 14, name: "Caesar Salad", price: 11.0, category: "starters", image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=500&q=80" },
  { id: 15, name: "Beef Burger", price: 16.0, category: "main", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80" },
  { id: 16, name: "Margherita Pizza", price: 18.0, category: "main", image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500&q=80" },
  { id: 17, name: "Club Sandwich", price: 13.5, category: "main", image: "https://th.bing.com/th/id/OIP.SESlR4Ko6AgKpyimaNZAcgHaE8?w=251&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
  { id: 18, name: "Fish and Chips", price: 19.0, category: "main", image: "https://th.bing.com/th/id/OIP.7zD5s3lodEMk1hjVvEtKhAHaFj?w=317&h=191&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
  { id: 19, name: "Margarita Cocktail", price: 12.0, category: "drinks", image: "https://th.bing.com/th/id/OIP.0SadrehFVvKE99hOoV1tpwHaLI?w=203&h=306&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
  { id: 20, name: "Mango Lassi", price: 6.0, category: "drinks", image: "https://th.bing.com/th/id/OIP.EFaQgxiDI3ZeE19ugpUo0gHaLH?w=203&h=304&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
  { id: 21, name: "Fresh Orange Juice", price: 5.5, category: "drinks", image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=500&q=80" },
  { id: 22, name: "Banana Split", price: 10.5, category: "icecreams", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500&q=80" },
  { id: 23, name: "Chocolate Lava Cake", price: 11.5, category: "icecreams", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500&q=80" },
  { id: 24, name: "Tiramisu", price: 9.0, category: "icecreams", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&q=80" },
  { id: 25, name: "Honey Glazed Wings", price: 10.0, category: "starters", image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500&q=80" },
  { id: 26, name: "Classic Bruschetta", price: 8.5, category: "starters", image: "https://images.unsplash.com/photo-1572656631137-7935297eff55?w=500&q=80" },
  { id: 27, name: "Grilled Lamb Chops", price: 38.0, category: "main", image: "https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=500&q=80" },
  { id: 28, name: "Buddha Veggie Bowl", price: 17.5, category: "main", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80" },
  { id: 29, name: "Lemon Mint Soda", price: 5.0, category: "drinks", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&q=80" },
  { id: 30, name: "Rich Hot Chocolate", price: 7.0, category: "drinks", image: "https://th.bing.com/th/id/OIP.s-KDWdQTdBnOHPciGAdfLwHaHa?w=187&h=188&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" }
];

let cart = [];
let currentPage = 1;
const itemsPerPage = 6;
let currentCategory = "all";

document.addEventListener("DOMContentLoaded", () => {
  renderItems("all");
  updateCartUI();
});

function renderItems(category, page = 1) {
  currentCategory = category;
  currentPage = page;
  const grid = document.getElementById("food-grid");
  grid.innerHTML = "";

  let filtered = category === "all" ? foodItems : foodItems.filter((item) => item.category === category);

  if (category === "all") {
    const startIndex = (page - 1) * itemsPerPage;
    const paginatedItems = filtered.slice(startIndex, startIndex + itemsPerPage);
    filtered = paginatedItems;
    renderPagination(foodItems.length);
  } else {
    document.getElementById("pagination").innerHTML = "";
  }

  filtered.forEach((item) => {
    const card = document.createElement("div");
    card.className = "food-card bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 group";
    card.innerHTML = `
            <div class="relative h-48 overflow-hidden">
                <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover transition-all duration-500">
                <div class="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-indigo-600 font-bold shadow-sm">
                    $${item.price.toFixed(2)}
                </div>
            </div>
            <div class="p-5">
                <h3 class="text-lg font-bold text-slate-800 mb-1">${item.name}</h3>
                <p class="text-slate-500 text-sm mb-4 leading-relaxed">Freshly prepared with premium ingredients and authentic flavors.</p>
                <button onclick="addToCart(${item.id})" class="w-full bg-slate-50 group-hover:bg-indigo-600 group-hover:text-white text-slate-700 font-semibold py-3 rounded-2xl transition-all flex items-center justify-center gap-2">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                    Add to Order
                </button>
            </div>
        `;
    grid.appendChild(card);
  });
}

function renderPagination(totalItems) {
  const pagination = document.getElementById("pagination");
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  pagination.innerHTML = "";

  if (totalPages <= 1) return;

  const container = document.createElement("div");
  container.className = "flex justify-center items-center gap-2 py-8";

  const prevBtn = document.createElement("button");
  prevBtn.innerText = "Previous";
  prevBtn.disabled = currentPage === 1;
  prevBtn.className = `px-4 py-2 rounded-xl border ${currentPage === 1 ? "text-slate-300 border-slate-100" : "text-slate-600 border-slate-200 hover:bg-slate-50 active:scale-95 transition-all"}`;
  prevBtn.onclick = () => renderItems("all", currentPage - 1);
  container.appendChild(prevBtn);

  for (let i = 1; i <= totalPages; i++) {
    const pageBtn = document.createElement("button");
    pageBtn.innerText = i;
    pageBtn.className = `w-10 h-10 rounded-xl font-bold transition-all ${i === currentPage ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100" : "text-slate-600 border border-slate-200 hover:bg-slate-50"}`;
    pageBtn.onclick = () => renderItems("all", i);
    container.appendChild(pageBtn);
  }

  const nextBtn = document.createElement("button");
  nextBtn.innerText = "Next";
  nextBtn.disabled = currentPage === totalPages;
  nextBtn.className = `px-4 py-2 rounded-xl border ${currentPage === totalPages ? "text-slate-300 border-slate-100" : "text-slate-600 border-slate-200 hover:bg-slate-50 active:scale-95 transition-all"}`;
  nextBtn.onclick = () => renderItems("all", currentPage + 1);
  container.appendChild(nextBtn);

  pagination.appendChild(container);
}

function filterItems(category) {
  document.querySelectorAll(".cat-btn").forEach((btn) => {
    btn.classList.remove("bg-indigo-600", "text-white", "shadow-lg", "shadow-indigo-100");
    btn.classList.add("bg-white", "text-slate-600", "border", "border-slate-200");
  });

  const activeBtn = event.currentTarget;
  activeBtn.classList.remove("bg-white", "text-slate-600", "border", "border-slate-200");
  activeBtn.classList.add("bg-indigo-600", "text-white", "shadow-lg", "shadow-indigo-100");

  renderItems(category, 1);
}

function addToCart(id) {
  const item = foodItems.find((i) => i.id === id);
  const existing = cart.find((i) => i.id === id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  updateCartUI();
}

function updateQuantity(id, change) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;

  item.quantity += change;
  if (item.quantity <= 0) {
    cart = cart.filter((i) => i.id !== id);
  }

  updateCartUI();
}

function updateCartUI() {
  const cartItems = document.getElementById("cart-items");
  const cartCount = document.getElementById("cart-count");
  const subtotalEl = document.getElementById("subtotal");
  const taxEl = document.getElementById("tax");
  const totalEl = document.getElementById("total");

  if (cart.length === 0) {
    cartItems.innerHTML = `
            <div class="text-center py-12 text-slate-400">
                <svg class="w-12 h-12 mx-auto mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                <p>Empty cart</p>
            </div>
        `;
  } else {
    cartItems.innerHTML = cart
      .map(
        (item) => `
            <div class="flex items-center gap-4 group">
                <img src="${item.image}" class="w-16 h-16 rounded-2xl object-cover shadow-sm">
                <div class="flex-1">
                    <h4 class="font-bold text-slate-800 text-sm h-10 overflow-hidden line-clamp-2">${item.name}</h4>
                    <div class="flex items-center justify-between mt-1">
                        <span class="text-indigo-600 font-bold">$${(item.price * item.quantity).toFixed(2)}</span>
                        <div class="flex items-center gap-2 bg-slate-100 rounded-lg p-1">
                            <button onclick="updateQuantity(${item.id}, -1)" class="w-6 h-6 flex items-center justify-center bg-white rounded-md shadow-sm hover:text-indigo-600">-</button>
                            <span class="w-4 text-center text-xs font-bold">${item.quantity}</span>
                            <button onclick="updateQuantity(${item.id}, 1)" class="w-6 h-6 flex items-center justify-center bg-white rounded-md shadow-sm hover:text-indigo-600">+</button>
                        </div>
                    </div>
                </div>
            </div>
        `,
      )
      .join("");
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  cartCount.innerText = `${cart.length} Items`;
  subtotalEl.innerText = `$${subtotal.toFixed(2)}`;
  taxEl.innerText = `$${tax.toFixed(2)}`;
  totalEl.innerText = `$${total.toFixed(2)}`;
}

function checkout() {
  if (cart.length === 0) {
    alert("Please add items to cart first!");
    return;
  }

  const printItems = document.getElementById("print-items");
  const now = new Date();

  document.getElementById("print-date").innerText = now.toLocaleDateString();
  document.getElementById("print-time").innerText = now.toLocaleTimeString();

  printItems.innerHTML = cart
    .map(
      (item) => `
        <div class="flex justify-between py-1 border-b border-black/10 border-dotted">
            <div class="flex-1 text-left">
                <div>${item.name}</div>
                <div class="text-[10px] opacity-70">${item.quantity} x $${item.price.toFixed(2)}</div>
            </div>
            <div class="font-bold">$${(item.price * item.quantity).toFixed(2)}</div>
        </div>
    `,
    )
    .join("");

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  document.getElementById("print-subtotal").innerText = `$${subtotal.toFixed(2)}`;
  document.getElementById("print-total").innerText = `$${total.toFixed(2)}`;

  const printSection = document.getElementById("print-section");
  printSection.classList.remove("hidden");

  window.print();

  setTimeout(() => {
    printSection.classList.add("hidden");
    cart = [];
    updateCartUI();
  }, 500);
}
