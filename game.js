// REFERENSI ELEMEN DOM (Diselaraskan dengan ID pada game.html)
const displayUsername = document.getElementById("display-username");
const displayLevel = document.getElementById("display-level");
const timerDisplay = document.getElementById("timer-display");
const gridBoard = document.getElementById("grid-board");
const targetDisplay = document.getElementById("target-number");
const livesDisplay = document.getElementById("lives-display");

// Elemen Modal Finish / Game Over
const modalHasil = document.getElementById("modal-hasil");
const badgeStatus = document.getElementById("badge-status");
const judulHasil = document.getElementById("judul-hasil");
const pesanHasil = document.getElementById("pesan-hasil");
const skorAkhir = document.getElementById("skor-akhir");
const btnMainLagi = document.getElementById("btn-main-lagi");
const btnGantiLevel = document.getElementById("btn-ganti-level");
const panelGantiLevel = document.getElementById("panel-ganti-level");
const opsiLevelModalList = document.querySelectorAll(".opsi-level-modal");
const tombolKeluarList = document.querySelectorAll(".tombol-keluar, .tombol-sekunder:not(#btn-ganti-level)");


// VALIDASI SESI LOGIN & DATA PEMAIN
const LEVEL_CONFIG = {
  easy: { size: 3, maxNumber: 9, timeLimit: 25 },
  medium: { size: 4, maxNumber: 16, timeLimit: 35 },
  hard: { size: 5, maxNumber: 25, timeLimit: 45 }
};

const pemainAktif = sessionStorage.getItem("sg_username");
const levelMentah = sessionStorage.getItem("sg_level");
const levelAktif = LEVEL_CONFIG[levelMentah] ? levelMentah : "easy";

// Kembalikan ke halaman login jika sesi username tidak ditemukan
if (!pemainAktif) {
  window.location.href = "index.html";
}

// STATE PERMAINAN & FUNGSI HUD / TIMER
let durasiTotal = 25;
let sisaWaktu = 25;
let intervalTimer = null;
let gameSedangBerjalan = false;

let currentTarget = 1;
let maxNumber = 9;
let remainingLives = 3;
let isGameActive = false;

/**
 * Memformat angka detik menjadi tampilan MM:SS (contoh: 25 -> "00:25")
 * agar seragam dengan format waktu pada game.html.
 */
function formatWaktu(totalDetik) {
  const menit = Math.floor(totalDetik / 60);
  const detik = totalDetik % 60;
  return `${String(menit).padStart(2, "0")}:${String(detik).padStart(2, "0")}`;
}

/**
 * Memperbarui informasi Username, Level, dan Timer pada header HUD.
 */
function perbaruiTampilanHUD() {
  if (displayUsername) {
    displayUsername.textContent = pemainAktif;
  }
  if (displayLevel) {
    displayLevel.textContent = levelAktif.toUpperCase();
  }
  if (timerDisplay) {
    timerDisplay.textContent = formatWaktu(sisaWaktu);
  }
}

function hentikanTimer() {
  if (intervalTimer !== null) {
    clearInterval(intervalTimer);
    intervalTimer = null;
  }
}

/**
 * Menampilkan layar modal hasil akhir menggunakan class ".aktif"
 * sesuai aturan tampilan pada style.css.
 */
function selesaikanGame(menang, catatanTambahan = "") {
  if (!gameSedangBerjalan) return;
  gameSedangBerjalan = false;
  isGameActive = false;
  hentikanTimer();

  // Putar musik menang atau kalah sekaligus hentikan backsound
  if (menang) {
    putarSuaraMenang();
  } else {
    putarSuaraKalah();
  }

  const lang = localStorage.getItem("sg_lang") || "id";
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.id;

  if (judulHasil) {
    judulHasil.textContent = menang ? dict.modal_finish : dict.modal_gameover;
  }
  if (badgeStatus) {
    badgeStatus.textContent = menang ? dict.modal_finish : dict.modal_gameover;
  }
  if (pesanHasil) {
    pesanHasil.textContent = menang
      ? dict.success_msg(pemainAktif, levelAktif)
      : catatanTambahan || dict.timeout_msg;
  }
  if (skorAkhir) {
    // Hitung total waktu yang dihabiskan pemain (durasi awal dikurangi sisa waktu)
    const waktuTerpakai = Math.max(0, durasiTotal - sisaWaktu);
    skorAkhir.textContent = formatWaktu(waktuTerpakai);
  }
  if (modalHasil) {
    modalHasil.classList.add("aktif");
  }
}

function handleGameFinish() {
  selesaikanGame(true);
}

function handleGameOver(alasan) {
  selesaikanGame(false, alasan);
}

function mulaiTimer(durasiAwal) {
  hentikanTimer();
  durasiTotal = durasiAwal;
  sisaWaktu = durasiAwal;
  gameSedangBerjalan = true;
  perbaruiTampilanHUD();

  intervalTimer = setInterval(function () {
    sisaWaktu -= 1;
    perbaruiTampilanHUD();

    if (sisaWaktu <= 0) {
      sisaWaktu = 0;
      perbaruiTampilanHUD();
      selesaikanGame(false, "Waktu habis sebelum semua angka ditemukan.");
    }
  }, 1000);
}

// LOGIKA PAPAN GRID, PENGACAKAN ANGKA, & NYAWA HATI
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

/**
 * Merender 3 ikon SVG hati menggunakan class ".ikon-hati" dan ".hilang"
 * yang telah didefinisikan pada style.css.
 */
function updateLivesUI() {
  if (!livesDisplay) return;
  livesDisplay.innerHTML = "";

  for (let i = 0; i < 3; i++) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.classList.add("ikon-hati");
    if (i >= remainingLives) {
      svg.classList.add("hilang");
    }

    const path = document.createElementNS(svgNS, "path");
    path.setAttribute(
      "d",
      "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
    );
    svg.appendChild(path);
    livesDisplay.appendChild(svg);
  }
}

/**
 * Membangun kotak-kotak angka acak ke dalam #grid-board
 * menggunakan class ".tombol-angka" sesuai style.css.
 */
function initGameplay(levelKey = "easy") {
  const config = LEVEL_CONFIG[levelKey] || LEVEL_CONFIG.easy;

  currentTarget = 1;
  maxNumber = config.maxNumber;
  remainingLives = 3;
  isGameActive = true;

  if (targetDisplay) targetDisplay.textContent = currentTarget;
  updateLivesUI();

  const numbers = Array.from({ length: maxNumber }, (_, index) => index + 1);
  const shuffledNumbers = shuffleArray(numbers);

  if (gridBoard) {
    gridBoard.innerHTML = "";
    gridBoard.style.gridTemplateColumns = `repeat(${config.size}, 1fr)`;
    gridBoard.style.gridTemplateRows = `repeat(${config.size}, 1fr)`;

    shuffledNumbers.forEach((num) => {
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "tombol-angka";
      cell.textContent = num;

      cell.addEventListener("click", () => handleCellClick(cell, num));
      gridBoard.appendChild(cell);
    });
  }

  return config.timeLimit;
}

function handleCellClick(cell, clickedNumber) {
  if (!isGameActive || cell.classList.contains("selesai")) return;

  if (clickedNumber === currentTarget) {
    putarSuaraKlik(true); // Bunyi tap halus saat angka benar
    clearTimeout(cell.wrongTimeout);
    cell.classList.remove("salah");
    cell.classList.add("selesai");
    cell.disabled = true;

    if (currentTarget === maxNumber) {
      isGameActive = false;
      handleGameFinish();
    } else {
      currentTarget++;
      if (targetDisplay) targetDisplay.textContent = currentTarget;
    }
  } else {
    putarSuaraKlik(false); // Bunyi rendah + getar tipis saat salah
    remainingLives--;
    updateLivesUI();

    clearTimeout(cell.wrongTimeout);
    cell.classList.remove("salah");
    void cell.offsetWidth;
    cell.classList.add("salah");

    cell.wrongTimeout = setTimeout(() => {
      cell.classList.remove("salah");
    }, 500);

    if (remainingLives <= 0) {
      isGameActive = false;
      handleGameOver("Kesempatan habis (3x salah klik)!");
    }
  }
}

// EVENT TOMBOL MODAL & INISIALISASI SAAT HALAMAN DIMUAT
if (btnMainLagi) {
  btnMainLagi.addEventListener("click", function () {
    window.location.reload();
  });
}

if (btnGantiLevel && panelGantiLevel) {
  btnGantiLevel.addEventListener("click", function () {
    panelGantiLevel.classList.toggle("aktif");

    // Tandai level yang sedang aktif saat ini
    opsiLevelModalList.forEach(function (tombolLevel) {
      tombolLevel.classList.toggle(
        "level-saat-ini",
        tombolLevel.dataset.level === levelAktif
      );
    });
  });
}

opsiLevelModalList.forEach(function (tombolLevel) {
  tombolLevel.addEventListener("click", function () {
    const levelBaru = tombolLevel.dataset.level;
    if (!levelBaru) return;

    // Simpan level baru tanpa menghapus sg_username, lalu mulai ulang game
    sessionStorage.setItem("sg_level", levelBaru);
    window.location.reload();
  });
});

tombolKeluarList.forEach(function (tombol) {
  tombol.addEventListener("click", function () {
    hentikanTimer();
    sessionStorage.removeItem("sg_username");
    sessionStorage.removeItem("sg_level");
  });
});

// Jalankan pembuatan papan grid dan mulai hitung mundur timer saat halaman dibuka
const durasiPermainan = initGameplay(levelAktif);
mulaiTimer(durasiPermainan);

// PENGATURAN AUDIO, EFEK KLIK, & TOMBOL MUTE
const bgMusic = document.getElementById("bg-music");
const sfxMenang = document.getElementById("sfx-menang");
const sfxKalah = document.getElementById("sfx-kalah");
const btnMute = document.getElementById("btn-mute");
const ikonSuaraNyala = document.getElementById("ikon-suara-nyala");
const ikonSuaraMati = document.getElementById("ikon-suara-mati");

let isMuted = false;
let audioCtx = null;

function putarSuaraKlik(benar) {
  if (!benar && navigator.vibrate) {
    navigator.vibrate(40); // Getar halus 40ms kalau perangkat mendukung
  }
  if (isMuted) return;

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  if (!audioCtx) audioCtx = new AudioContextClass();

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);

  const sekarang = audioCtx.currentTime;
  if (benar) {
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, sekarang);
    osc.frequency.exponentialRampToValueAtTime(680, sekarang + 0.06);
    gain.gain.setValueAtTime(0.12, sekarang);
    gain.gain.exponentialRampToValueAtTime(0.001, sekarang + 0.06);
    osc.start(sekarang);
    osc.stop(sekarang + 0.06);
  } else {
    osc.type = "triangle";
    osc.frequency.setValueAtTime(160, sekarang);
    osc.frequency.exponentialRampToValueAtTime(100, sekarang + 0.12);
    gain.gain.setValueAtTime(0.15, sekarang);
    gain.gain.exponentialRampToValueAtTime(0.001, sekarang + 0.12);
    osc.start(sekarang);
    osc.stop(sekarang + 0.12);
  }
}

function mulaiBacksound() {
  if (!bgMusic || isMuted) return;
  bgMusic.volume = 0.4;
  bgMusic.play().then(() => {
    document.removeEventListener("click", mulaiBacksound);
  }).catch(() => {});
}

function putarSuaraMenang() {
  if (bgMusic) bgMusic.pause();
  if (sfxMenang && !isMuted) {
    sfxMenang.currentTime = 0;
    sfxMenang.volume = 0.6;
    sfxMenang.play().catch(() => {});
  }
}

function putarSuaraKalah() {
  if (bgMusic) bgMusic.pause();
  if (sfxKalah && !isMuted) {
    sfxKalah.currentTime = 0;
    sfxKalah.volume = 0.6;
    sfxKalah.play().catch(() => {});
  }
}

if (btnMute) {
  btnMute.addEventListener("click", function () {
    isMuted = !isMuted;
    if (bgMusic) bgMusic.muted = isMuted;
    if (sfxMenang) sfxMenang.muted = isMuted;
    if (sfxKalah) sfxKalah.muted = isMuted;

    btnMute.classList.toggle("aktif", isMuted);
    if (ikonSuaraNyala) ikonSuaraNyala.classList.toggle("sembunyi", isMuted);
    if (ikonSuaraMati) ikonSuaraMati.classList.toggle("sembunyi", !isMuted);

    if (!isMuted && bgMusic && bgMusic.paused && gameSedangBerjalan) {
      mulaiBacksound();
    }
  });
}

window.addEventListener("load", mulaiBacksound);
document.addEventListener("click", mulaiBacksound);