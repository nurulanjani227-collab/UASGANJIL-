// variabel untuk menyimpan porsi makan kucing
// dengan nilai awal nol (0)
let porsi = 0;

// siapkan aset suara di variabel
let suaraMakan = new Audio("gambar/narik.mp3");
let suaraMain = new Audio("gambar/tarik.mp3");
let suaraReset = new Audio("gambar/reset.mp3");

function beriMakan() {
  suaraMakan.currentTime = 0;
  suaraMakan.play();

  // 1. ambil teks dari input angka - UDAH DIBENERIN JADI input-koin
  let teksInput = document.getElementById('input-koin').value;
  let jumlahMakanan = Number(teksInput);
  if (isNaN(jumlahMakanan) || jumlahMakanan <= 0) {
    jumlahMakanan = 1;
  }
  porsi = porsi + jumlahMakanan;

  updateTampilan();
}

// fungsi untuk memperbarui tampilan html
function updateTampilan() {
  // update angka porsi DAN Rp - DITAMBAHIN LAGI teks-porsi NYA
  document.getElementById('teks-porsi').innerText = "Porsi: " + porsi;
  document.getElementById('teks-rp').innerText = "Rp : " + porsi;

  if (porsi >= 20) {
    document.getElementById('foto-kucing').src = "gambar/kantong.jpg";
    document.getElementById('status-kucing').innerText = "tabungan sultan 💰";
  } else if (porsi >= 10) {
    document.getElementById('foto-kucing').src = "gambar/diamond.jpg";
    document.getElementById('status-kucing').innerText = "tabungan naik level 💎";
  } else {
    document.getElementById('foto-kucing').src = "gambar/coin.jpg";
    document.getElementById('status-kucing').innerText = "koin 🪙";
  }
}

function tarikTabungan() {
  suaraMain.currentTime = 0;
  suaraMain.play();

  let teksInput = document.getElementById('input-koin').value;
  let jumlahMakanan = Number(teksInput);
  if (isNaN(jumlahMakanan) || jumlahMakanan <= 0) {
    jumlahMakanan = 1;
  }
  porsi = porsi - jumlahMakanan;

  // INI YANG DIBENERIN, } nya pindah ke bawah
  updateTampilan();
}

function resetTabungan() {
  suaraReset.currentTime = 0;
  suaraReset.play();

  porsi = 0;
  document.getElementById('input-koin').value = 1;
  updateTampilan();
}