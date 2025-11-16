const users =[
  {email:"serhat@test.com", password:"123456", role:"user"},
  {email:"admin@admin.com", password:"admin123", role:"admin"}
];

document.addEventListener("DOMContentLoaded", () => {
  const authBtn = document.getElementById("authBtn");
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const userRole = localStorage.getItem("userRole");

  if (authBtn) {
    if (isLoggedIn) {
      authBtn.textContent = "Hesabım";

      // Admin kullanıcıysa admin paneline yönlendir
      if (userRole === "admin") {
        authBtn.onclick = () => goToPage("html/admin.html");
      } else {
        authBtn.onclick = () => goToPage("html/hesabim.html");
      }
    } else {
      authBtn.textContent = "Giriş";
      authBtn.onclick = () => goToPage("html/loginPage.html");
    }
  }
});

function goToPage(page) {
  window.location.href = page;
}

function loginUser() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const message = document.getElementById("loginMessage");
  
  const user = users.find(u=> u.email === email && u.password === password);

  if (user) {
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userEmail", user.email);
    localStorage.setItem("userRole", user.role);

    message.textContent = "Giriş başarılı! Ana sayfaya yönlendiriliyorsunuz...";
    message.style.color = "green";

    setTimeout(() => {
      window.location.href = "../index.html";
    }, 1200);
  } else {
    message.textContent = "E-posta veya şifre hatalı!";
    message.style.color = "red";
  }
}

function logout() {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("userEmail");
  localStorage.removeItem("userRole");
  window.location.href = "../index.html";
}
