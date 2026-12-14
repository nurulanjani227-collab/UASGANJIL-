// variabel untuk menyimpan porsi makan kucing
// dengan nilai awal nol (0)
let porsi = 0;

// siapkan aset suara di variabel
let suaraMakan = new Audio("gambar/narik.mp3");
let suaraMain = new Audio("gambar/tarik.mp3");
let suaraReset = new Audio("gambar/reset.mp3");

function beriMakan() {
  // efek suara makan
  suaraMakan.currentTime = 0;
  suaraMakan.play();

  // 1. ambil teks dari input angka
  let teksInput = document.getElementById('input-makanan').value;
  // 2. ubah string menjadi angka
  let jumlahMakanan = Number(teksInput);
  // 3. kalau kosong / bukan angka, anggap 1
  if (isNaN(jumlahMakanan) || jumlahMakanan <= 0) {
    jumlahMakanan = 1;
  }
  // 4. operasi penjumlahan angka
  porsi = porsi + jumlahMakanan;

  updateTampilan();
}

// fungsi untuk memperbarui tampilan html
function updateTampilan() {
  // update angka porsi makan
  document.getElementById('teks-porsi').innerText = porsi;

  if (porsi >= 20) {
    // tabungan sultan - kantong duit
    document.getElementById('foto-kucing').src = "gambar/kantong.jpg";
    document.getElementById('status-kucing').innerText = "tabungan sultan 💰";
  } else if (porsi >= 10) {
    // tabungan naik level - diamond
    document.getElementById('foto-kucing').src = "gambar/diamond.jpg";
    document.getElementById('status-kucing').innerText = "tabungan naik level 💎";
  } else {
    // tabungan pemula - koin
    document.getElementById('foto-kucing').src = "gambar/coin.jpg";
    document.getElementById('-kucing').innerText = "koin 🪙";
  }
}

function tarikTabungan() {
  // efek suara main
  suaraMain.currentTime = 0;
  suaraMain.play();

  // mengurangi porsi 1, jangan sampai negatif
  if (porsi > 0) {
    porsi = porsi - 1;
  }
  updateTampilan();
}

function resetTabungan() {
  // efek suara reset
  suaraReset.currentTime = 0;
  suaraReset.play();

  porsi = 0;
  document.getElementById('input-makanan').value = 1;
  updateTampilan();
}