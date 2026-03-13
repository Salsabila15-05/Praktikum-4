// ==============================
// FITUR 1: DARK MODE TOGGLE
// ==============================
const darkToggleBtn = document.querySelector('#dark-toggle');
const body = document.body;

// Cek apakah dark mode sudah tersimpan sebelumnya
if (localStorage.getItem('darkMode') === 'aktif') {
  body.classList.add('dark-mode');
  darkToggleBtn.textContent = '☀️ Light Mode';
}

darkToggleBtn.addEventListener('click', function() {
  body.classList.toggle('dark-mode');

  const isDarkMode = body.classList.contains('dark-mode');

  if (isDarkMode) {
    darkToggleBtn.textContent = '☀️ Light Mode';
    localStorage.setItem('darkMode', 'aktif');
  } else {
    darkToggleBtn.textContent = '🌙 Dark Mode';
    localStorage.setItem('darkMode', 'nonaktif');
  }
});

// ==============================
// FITUR 2: COUNTER
// ==============================
let count = 0;
let totalKlik = 0;

const angkaDisplay = document.querySelector('#angka-counter');
const pesanDisplay = document.querySelector('#counter-pesan');
const btnTambah = document.querySelector('#btn-tambah');
const btnKurang = document.querySelector('#btn-kurang');

function updatePesan(n) {
  if (n === 0) {
    pesanDisplay.textContent = 'Yuk mulai minum air!';
    angkaDisplay.style.color = '#2E74B5';
  } else if (n < 4) {
    pesanDisplay.textContent = 'Kurang minum nih...';
    angkaDisplay.style.color = '#DC2626';
  } else if (n < 8) {
    pesanDisplay.textContent = 'Lumayan, terus tambah! 💧';
    angkaDisplay.style.color = '#F59E0B';
  } else {
    pesanDisplay.textContent = 'Keren! Sudah cukup minum air hari ini! 🎉';
    angkaDisplay.style.color = '#16A34A';
  }
}

function animasiLoncat() {
  angkaDisplay.classList.remove('loncat');
  void angkaDisplay.offsetWidth; // reset animasi
  angkaDisplay.classList.add('loncat');
}

function cekKonfeti() {
  totalKlik++;
  if (totalKlik % 10 === 0) {
    const konfeti = ['🎉', '🎊', '✨', '🌟', '💥'];
    let teks = '';
    for (let i = 0; i < 10; i++) {
      teks += konfeti[Math.floor(Math.random() * konfeti.length)] + ' ';
    }
    pesanDisplay.textContent = teks;
  }
}

btnTambah.addEventListener('click', function() {
  count++;
  angkaDisplay.textContent = count;
  animasiLoncat();
  cekKonfeti();
  updatePesan(count);
});

btnKurang.addEventListener('click', function() {
  if (count > 0) {
    count--;
    angkaDisplay.textContent = count;
    animasiLoncat();
    cekKonfeti();
    updatePesan(count);
  }
});

// ==============================
// FITUR 3: VALIDASI FORM
// ==============================

const btnKirim = document.querySelector('#btn-kirim');
const inputNama = document.querySelector('#input-nama');
const inputEmail = document.querySelector('#input-email');
const inputPesan = document.querySelector('#input-pesan');
const formFeedback = document.querySelector('#form-feedback');

function tampilkanPesan(teks, tipe) {
  formFeedback.textContent = teks;
  formFeedback.className = 'feedback ' + tipe; // set class
}

function isEmailValid(email) {
  const regex = /^[a-z0-9.]+@[a-z]+\.[a-z]{2,}$/i;
  return regex.test(email);
}

btnKirim.addEventListener('click', function() {
  const nama = inputNama.value.trim();
  const email = inputEmail.value.trim();
  const pesan = inputPesan.value.trim();

  // Validasi: field kosong
  if (nama === '' || email === '' || pesan === '') {
    tampilkanPesan('⚠️ Semua field harus diisi!', 'error');
    return; // stop eksekusi di sini
  }

  // Validasi: format email
  if (!isEmailValid(email)) {
    tampilkanPesan('⚠️ Format email tidak valid! Contoh: nama@email.com', 'error');
    return;
  }

  // Jika semua valid
  tampilkanPesan('✅ Pesan berhasil dikirim! Terima kasih, ' + nama + '!', 'success');

  // Kosongkan form setelah berhasil
  inputNama.value = '';
  inputEmail.value = '';
  inputPesan.value = '';
});
