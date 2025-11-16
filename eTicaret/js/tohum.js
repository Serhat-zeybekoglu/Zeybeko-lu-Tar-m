 const products = [
      { id: 13, name: "Ispanak", price: 250, image: "../img/a.png" },
      { id: 14, name: "Turp", price: 120, image: "../img/a.png" },
      { id: 15, name: "Semiz otu", price: 4500, image: "../img/a.png" },
      { id: 16, name: "Salatalık", price: 350, image: "../img/a.png" },
      { id: 17, name: "Domates", price: 250, image: "../img/a.png" },
      { id: 18, name: "Havuç", price: 120, image: "../img/a.png" },
      { id: 19, name: "Karpuz", price: 4500, image: "../img/a.png" },
      { id: 20, name: "Kavun", price: 350, image: "../img/a.png" },
      { id: 21, name: "Acur", price: 250, image: "../img/a.png" },
      { id: 22, name: "Dereotu", price: 120, image: "../img/a.png" },
      { id: 23, name: "Patlıcan", price: 4500, image: "../img/a.png" },
      { id: 24, name: "Bakla", price: 350, image: "../img/a.png" }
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
    // Sepete Ekleme
    function addToCart(id) {
      const product = products.find(p => p.id === id);
      const existing = cart.find(item => item.id === id);
      if(existing) {
        existing.quantity++;
      }else {
        cart.push({...product, quantity: 1 });
      }
      localStorage.setItem("cart", JSON.stringify(cart));
      alert(`${product.name} sepete eklendi 🛒`);
    }