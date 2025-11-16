 const products = [
      { id: 50, name: "A", price: 250, discountPrice: 200, image: "img/a.png" },
      { id: 51, name: "B", price: 120, discountPrice:50, image: "img/a.png" },
      { id: 52, name: "C", price: 4500, discountPrice:3999, image: "img/a.png" },
      { id: 53, name: "D", price: 350, discountPrice:300, image: "img/a.png" },
      { id: 54, name: "E", price: 250, discountPrice:245, image: "img/a.png" },
      { id: 55, name: "F", price: 120, discountPrice:100, image: "img/a.png" },
      { id: 56, name: "G", price: 4500, discountPrice:4290, image: "img/a.png" },
      { id: 57, name: "H", price: 456, discountPrice:123, image: "img/a.png" }
    ];

    const productList = document.getElementById("product-list");
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Ürünleri listeleme
    products.forEach(product => {

      const discountPercent = Math.round(((product.price - product.discountPrice)/ product.price)*100);

      const card = document.createElement("div");
      card.classList.add("product-card");

      card.innerHTML = `
        <div class="discount-badge">-%${discountPercent}</div>
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>
        <span class="old-price">${product.price} TL</span>
        <span class="new-price">${product.discountPrice} TL</span>
        </p>
        <button class="btn" onclick="addToCart(${product.id})">Sepete Ekle</button>
      `;

      productList.appendChild(card);
    });

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);

  if(existing) {
    existing.quantity++;
  }else {
    cart.push({...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${product.name} sepete eklendi 🛒`)
}