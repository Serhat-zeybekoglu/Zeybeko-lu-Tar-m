// Alan düzenleme fonksiyonu
function editField(id) {
  const span = document.getElementById(id);
  const oldValue = span.textContent;
  const newValue = prompt("Yeni değeri girin:", oldValue);

  if (newValue !== null && newValue.trim() !== "") {
    span.textContent = newValue;
    alert("Bilgi güncellendi!");
    // TODO: Backend'e güncellenen bilgiyi gönder (örneğin: fetch() veya axios ile)
  }
}

// Şifre değiştirme fonksiyonu
function changePassword() {
  const oldPass = document.getElementById("oldPassword").value;
  const newPass = document.getElementById("newPassword").value;
  const confirmPass = document.getElementById("confirmPassword").value;

  if (!oldPass || !newPass || !confirmPass) {
    alert("Lütfen tüm alanları doldurun.");
    return;
  }
  if (newPass !== confirmPass) {
    alert("Yeni şifreler uyuşmuyor!");
    return;
  }

  alert("Şifre başarıyla güncellendi!");
  // TODO: Backend tarafında şifre güncelleme işlemi yapılacak
}
