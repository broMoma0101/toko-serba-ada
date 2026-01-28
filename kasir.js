let items = [];
let total = 0;

document.getElementById('formBarang').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('namaBarang').value;
  const price = parseInt(document.getElementById('hargaBarang').value);
  const quantity = parseInt(document.getElementById('jumlahBarang').value);

  const subtotal = price * quantity;
  items.push({ name, price, quantity, subtotal });
  total += subtotal;

  updateDaftarBarang();
  document.getElementById('bayarSection').style.display = 'block';
  e.target.reset();
});

function updateDaftarBarang() {
  const daftar = document.getElementById('daftarBarang');
  daftar.innerHTML = '';
  items.forEach(item => {
    daftar.innerHTML += `<p>${item.name} x ${item.quantity}: Rp ${item.subtotal.toLocaleString()}</p>`;
  });
  daftar.innerHTML += `<p><strong>Total: Rp ${total.toLocaleString()}</strong></p>`;
}

function prosesBayar() {
  const bayar = parseInt(document.getElementById('bayarInput').value);
  const kembalian = bayar - total;
  const hasil = document.getElementById('hasilBayar');

  if (kembalian >= 0) {
    hasil.innerHTML = `<p class="diskon">Kembalian: Rp ${kembalian.toLocaleString()}</p>`;
  } else {
    hasil.innerHTML = `<p class="kurang">Uang Kurang: Rp ${Math.abs(kembalian).toLocaleString()}</p>`;
  }

  // Tampilkan struk
  const struk = document.getElementById('strukBelanja');
  struk.innerHTML = '<h3>Struk Belanja</h3>' + daftarBarang.innerHTML + hasil.innerHTML;
  struk.style.display = 'block';
}