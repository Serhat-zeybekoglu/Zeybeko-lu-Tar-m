const products = [
  { id: 1, name: "Şeker 25kg", price: 250, image: "../img/a.png" },
  { id: 2, name: "Sıvı gübre", price: 120, image: "../img/a.png" },
  { id: 3, name: "15.15.15 50 kg", price: 4500, image: "../img/a.png" },
  { id: 4, name: "combi", price: 350, image: "../img/a.png" },
  { id: 5, name: "Şeker 25kg", price: 250, image: "../img/a.png" },
  { id: 6, name: "Sıvı gübre", price: 120, image: "../img/a.png" },
  { id: 7, name: "15.15.15 50 kg", price: 4500, image: "../img/a.png" },
  { id: 8, name: "combi", price: 350, image: "../img/a.png" },
  { id: 9, name: "Şeker 25kg", price: 250, image: "../img/a.png" },
  { id: 10, name: "Sıvı gübre", price: 120, image: "../img/a.png" },
  { id: 11, name: "15.15.15 50 kg", price: 4500, image: "../img/a.png" },
  { id: 12, name: "combi", price: 350, image: "../img/a.png" }
];

const productList = document.getElementById("product-list");
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Ürünleri listele
products.forEach(product => {
  const card = document.createElement("div");
  card.classList.add("product-card");

  card.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <h3>${product.name}</h3>
    <p>${product.price} TL</p>
    <button class="btn" onclick="addToCart(${product.id})">Sepete Ekle</button>
  `;

  productList.appendChild(card);
});

// Sepete ekleme fonksiyonu
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${product.name} sepete eklendi 🛒`);
}
