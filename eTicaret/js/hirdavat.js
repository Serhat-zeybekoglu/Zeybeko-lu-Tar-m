 const products = [
      { id: 25, name: "Kürek", price: 250, image: "../img/a.png" },
      { id: 26, name: "Çapa", price: 120, image: "../img/a.png" },
      { id: 27, name: "Keser", price: 4500, image: "../img/a.png" },
      { id: 28, name: "Bağ makası", price: 350, image: "../img/a.png" },
      { id: 29, name: "Budama makası", price: 250, image: "../img/a.png" },
      { id: 30, name: "Turuncu Ek", price: 120, image: "../img/a.png" },
      { id: 31, name: "Kanagal boru", price: 4500, image: "../img/a.png" },
      { id: 32, name: "Sarı emici", price: 350, image: "../img/a.png" },
      { id: 33, name: "Kaplin Parça", price: 250, image: "../img/a.png" },
      { id: 34, name: "Redüksiyon", price: 120, image: "../img/a.png" },
      { id: 35, name: "Hortum rekoru", price: 4500, image: "../img/a.png" },
      { id: 36, name: "te", price: 350, image: "../img/a.png" }
    ];

    const productList = document.getElementById("product-list");
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Ürünleri listeleme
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

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);

  if(existing) {
    existing.quantity++;
  }else{
    cart.push({...product, quantity: 1 });
  } 
  localStorage.setItem("cart" , JSON.stringify(cart));
  alert(`${product.name} sepete eklendi 🛒`)
}