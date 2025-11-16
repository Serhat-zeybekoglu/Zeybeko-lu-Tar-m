 const products = [
      { id: 37, name: "Odun motoru", price: 250, image: "../img/a.png" },
      { id: 38, name: "Ot Biçme", price: 120, image: "../img/a.png" },
      { id: 39, name: "Elektronik makas", price: 4500, image: "../img/a.png" },
      { id: 40, name: "Ahtapot kafa", price: 350, image: "../img/a.png" },
      { id: 41, name: "A", price: 250, image: "../img/a.png" },
      { id: 42, name: "B", price: 120, image: "../img/a.png" },
      { id: 43, name: "C", price: 4500, image: "../img/a.png" },
      { id: 44, name: "D", price: 350, image: "../img/a.png" },
      { id: 45, name: "E", price: 250, image: "../img/a.png" },
      { id: 46, name: "F", price: 120, image: "../img/a.png" },
      { id: 47, name: "G", price: 4500, image: "../img/a.png" },
      { id: 48, name: "Ğ", price: 4500, image: "../img/a.png" },
      { id: 49, name: "H", price: 350, image: "../img/a.png" }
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
   
    //sepet ekleme 
    function addToCart(id) {
      const product = products.find(p => p.id === id);
      const existing = cart.find(item => item.id === id);

      if(existing) {
        existing.quantity++;
      }else{
        cart.push({...product, quantity: 1 });
      }
      localStorage.setItem("cart", JSON.stringify(cart));
      alert(`${product.name} sepete eklendi 🛒`);
    }
