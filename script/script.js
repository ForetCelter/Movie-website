const form = document.getElementById("ticketForm");
const namaInput = document.getElementById("nama");
const emailInput = document.getElementById("email");
const jumlahInput = document.getElementById("jumlah");
const totalHargaText = document.getElementById("total-harga");

const errorNama = document.getElementById("error-nama");
const errorEmail = document.getElementById("error-email");
const errorJumlah = document.getElementById("error-jumlah");

const hargaPerTiket = 50000;

jumlahInput.addEventListener("input", () => {
  const jumlah = parseInt(jumlahInput.value) || 0;
  const total = jumlah * hargaPerTiket;
  totalHargaText.textContent = `Total Harga: Rp ${total.toLocaleString("id-ID")}`;
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let valid = true;

  errorNama.textContent = "";
  errorEmail.textContent = "";
  errorJumlah.textContent = "";

  if (!namaInput.value.trim()) {
    errorNama.textContent = "Nama tidak boleh kosong.";
    valid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(emailInput.value)) {
    errorEmail.textContent = "Format email salah.";
    valid = false;
  }

  const jumlah = parseInt(jumlahInput.value);
  if (isNaN(jumlah) || jumlah < 1 || jumlah > 10) {
    errorJumlah.textContent = "Jumlah tiket harus 1–10.";
    valid = false;
  }

  if (valid) {
    alert("Pemesanan berhasil!");
    form.reset();
    totalHargaText.textContent = "Total Harga: Rp 0";
  }
});
