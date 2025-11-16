// Chart örneği
const ctx = document.getElementById('statsChart');
new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['Ziyaret', 'Ürün', 'Satış'],
    datasets: [{
      label: 'İstatistikler',
      data: [120, 45, 30],
    }]
  },
});

// Ürün listesi (örnek veri)
const productList = document.getElementById('productList');
const products = [];

// Formlar
const addForm = document.getElementById('addForm');
const deleteForm = document.getElementById('deleteForm');
const updateForm = document.getElementById('updateForm');

// Butonlar
document.getElementById('addBtn').onclick = () => toggleForm(addForm);
document.getElementById('deleteBtn').onclick = () => toggleForm(deleteForm);
document.getElementById('updateBtn').onclick = () => toggleForm(updateForm);

function toggleForm(form) {
  [addForm, deleteForm, updateForm].forEach(f => f.classList.add('hidden'));
  form.classList.remove('hidden');
}

// Ürün ekleme
addForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('productName').value;
  const price = document.getElementById('productPrice').value;
  const id = products.length + 1;
  
  products.push({ id, name, price });
  renderProducts();
  addForm.reset();
  alert("Ürün eklendi!");
});

// Ürün silme (şimdilik sadece frontend)
deleteForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const id = parseInt(document.getElementById('deleteId').value);
  const index = products.findIndex(p => p.id === id);
  if (index !== -1) {
    products.splice(index, 1);
    renderProducts();
    alert("Ürün silindi!");
  } else {
    alert("Bu ID'ye sahip ürün bulunamadı!");
  }
  deleteForm.reset();
});

// Ürün güncelleme (frontend simülasyon)
updateForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const id = parseInt(document.getElementById('updateId').value);
  const newName = document.getElementById('updateName').value;
  const newPrice = document.getElementById('updatePrice').value;

  const product = products.find(p => p.id === id);
  if (product) {
    if (newName) product.name = newName;
    if (newPrice) product.price = newPrice;
    renderProducts();
    alert("Ürün güncellendi!");
  } else {
    alert("Ürün bulunamadı!");
  }
  updateForm.reset();
});

function renderProducts() {
  productList.innerHTML = "";
  products.forEach(p => {
    const li = document.createElement('li');
    li.textContent = `#${p.id} - ${p.name} (${p.price}₺)`;
    productList.appendChild(li);
  });
}

function approveOrder() {
  alert("Sipariş onaylandı!");
}
