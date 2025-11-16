// Sepetten gelen bilgileri al
const checkoutData = JSON.parse(localStorage.getItem("checkoutData"));

if (checkoutData) {
  const { cart, totalPrice } = checkoutData;

  // Ürünleri listele
  const productSummary = document.querySelector(".product-summary");
  productSummary.innerHTML = "";

  cart.forEach(item => {
    const p = document.createElement("p");
    p.textContent = `${item.name} x${item.quantity} - ${item.price * item.quantity}₺`;
    productSummary.appendChild(p);
  });

  // Toplamı ekle
  const total = document.createElement("p");
  total.innerHTML = `<strong>Toplam: ${totalPrice}₺</strong>`;
  productSummary.appendChild(total);
} else {
  // Eğer veri yoksa kullanıcıyı sepet sayfasına geri yönlendir
  alert("Sepet bilgisi bulunamadı!");
  window.location.href = "sepet.html"; // senin sepet sayfanın ismi neyse
}

const form = document.getElementById("paymentForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = {
    cardHolderName: document.getElementById("cardHolderName").value,
    cardNumber: document.getElementById("cardNumber").value,
    expireMonth: document.getElementById("expireMonth").value,
    expireYear: document.getElementById("expireYear").value,
    cvc: document.getElementById("cvc").value,
  };

  if (data.cardNumber.length < 16) {
    alert("Kart numarası 16 haneli olmalı!");
    return;
  }

  alert("Test modunda ödeme gönderildi (backend henüz aktif değil).");
  console.log("Kart Bilgileri:", data);
});
