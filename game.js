// ==========================================
// BAGIAN ANGGOTA 3: CORE GAMEPLAY & GRID
// Branch: fitur-gameplay-grid
// ==========================================

// 1. Konfigurasi Parameter per Level
const LEVEL_CONFIG = {
  easy: { size: 3, maxNumber: 9, timeLimit: 25 },
  medium: { size: 4, maxNumber: 16, timeLimit: 35 },
  hard: { size: 5, maxNumber: 25, timeLimit: 45 }
};

// 2. State Permainan
let currentTarget = 1;
let maxNumber = 9;
let remainingLives = 3;
let isGameActive = false;

// Ambil elemen DOM sesuai kontrak ID
const gridBoard = document.getElementById("grid-board");
const targetDisplay = document.getElementById("target-number");
const livesDisplay = document.getElementById("lives-display");

// 3. Algoritma Pengacak Array (Fisher-Yates Shuffle)
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// 4. Inisialisasi & Render Papan Grid
function initGameplay(levelKey = "easy") {
  const config = LEVEL_CONFIG[levelKey] || LEVEL_CONFIG.easy;

  currentTarget = 1;
  maxNumber = config.maxNumber;
  remainingLives = 3;
  isGameActive = true;

  if (targetDisplay) targetDisplay.textContent = currentTarget;
  updateLivesUI();

  // Buat daftar angka 1 sampai maxNumber lalu acak
  const numbers = Array.from({ length: maxNumber }, (_, index) => index + 1);
  const shuffledNumbers = shuffleArray(numbers);

  // Atur jumlah kolom CSS Grid secara dinamis (3x3, 4x4, atau 5x5)
  gridBoard.innerHTML = "";
  gridBoard.style.gridTemplateColumns = `repeat(${config.size}, 1fr)`;

  // Cetak tombol kotak angka ke dalam #grid-board
  shuffledNumbers.forEach((num) => {
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "grid-cell";
    cell.textContent = num;

    cell.addEventListener("click", () => handleCellClick(cell, num));
    gridBoard.appendChild(cell);
  });

  // Kembalikan durasi waktu agar bisa dipakai oleh Timer Anggota 2
  return config.timeLimit;
}

// 5. Logika Pengecekan Klik Kotak
function handleCellClick(cell, clickedNumber) {
  if (!isGameActive || cell.classList.contains("found")) return;

  if (clickedNumber === currentTarget) {
    // KLIK BENAR
    cell.classList.add("found");
    cell.disabled = true;

    if (currentTarget === maxNumber) {
      // Semua angka ditemukan -> FINISH
      isGameActive = false;
      if (typeof handleGameFinish === "function") {
        handleGameFinish();
      } else {
        alert("FINISH! Semua angka berhasil ditemukan.");
      }
    } else {
      currentTarget++;
      if (targetDisplay) targetDisplay.textContent = currentTarget;
    }
  } else {
    // KLIK SALAH
    remainingLives--;
    updateLivesUI();

    // Reset & jalankan ulang animasi salah klik
    cell.classList.remove("wrong");
    void cell.offsetWidth;
    cell.classList.add("wrong");

    if (remainingLives <= 0) {
      // Nyawa habis -> GAME OVER
      isGameActive = false;
      if (typeof handleGameOver === "function") {
        handleGameOver("Kesempatan habis (3x salah klik)!");
      } else {
        alert("GAME OVER! Kesempatan habis.");
      }
    }
  }
}

// 6. Update Tampilan Sisa Nyawa
function updateLivesUI() {
  if (livesDisplay) {
    livesDisplay.textContent = "❤️".repeat(remainingLives) + "🖤".repeat(3 - remainingLives);
  }
}