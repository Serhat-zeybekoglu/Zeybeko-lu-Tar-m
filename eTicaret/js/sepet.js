let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

function renderCart() {
  cartItems.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <tr>
        <td colspan="5">Sepetiniz boş 🛒</td>
      </tr>
    `;
    cartTotal.textContent = "0₺";
    localStorage.setItem("cart", JSON.stringify(cart)); 
    return;
  }

  cart.forEach((item, index) => {
    const subtotal = item.price * item.quantity;
    total += subtotal;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.name}</td>
      <td>${item.price}₺</td>
      <td>
        <button onclick="changeQuantity(${index}, -1)">-</button>
        ${item.quantity}
        <button onclick="changeQuantity(${index}, 1)">+</button>
      </td>
      <td>${subtotal}₺</td>
      <td><button onclick="removeItem(${index})">🗑️</button></td>
    `;
    cartItems.appendChild(row);
  });

  cartTotal.textContent = total + "₺";
  localStorage.setItem("cart", JSON.stringify(cart));
}

function changeQuantity(index, delta) {
  cart[index].quantity += delta;
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart)); 
  renderCart();
}

function clearCart() {
  cart = [];
  localStorage.removeItem("cart"); 
  renderCart();
}

renderCart();

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if(cart.length==0){
    alert("sepetiniz boş!");
    return;
  }

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  localStorage.setItem("checkoutData", JSON.stringify({
    cart: cart,
    totalPrice: totalPrice
  }));
  window.location.href = "odeme.html";
})