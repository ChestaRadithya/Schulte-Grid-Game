const displayUsername = document.getElementById("display-username");
const displayLevel = document.getElementById("display-level");
const timerDisplay = document.getElementById("timer-display");
const resultModal = document.getElementById("result-modal");
const modalTitle = document.getElementById("modal-title");
const modalStats = document.getElementById("modal-stats");
const btnRestart = document.getElementById("btn-restart");
const btnLogout = document.getElementById("btn-logout");

const LABEL_LEVEL = {
  easy: "Easy (3x3 • 25s)",
  medium: "Medium (4x4 • 35s)",
  hard: "Hard (5x5 • 45s)",
};

const pemainAktif = sessionStorage.getItem("sg_username");
const levelMentah = sessionStorage.getItem("sg_level");
const levelAktif = LABEL_LEVEL[levelMentah] ? levelMentah : "easy";

if (!pemainAktif) {
  window.location.href = "index.html";
}

let sisaWaktu = 25;
let intervalTimer = null;
let gameSedangBerjalan = false;

function perbaruiTampilanHUD() {
  if (displayUsername) {
    displayUsername.textContent = `Player: ${pemainAktif}`;
  }
  if (displayLevel) {
    displayLevel.textContent = `Level: ${LABEL_LEVEL[levelAktif]}`;
  }
  if (timerDisplay) {
    timerDisplay.textContent = `${sisaWaktu}s`;
  }
}

function hentikanTimer() {
  if (intervalTimer !== null) {
    clearInterval(intervalTimer);
    intervalTimer = null;
  }
}

function selesaikanGame(menang, catatanTambahan = "") {
  if (!gameSedangBerjalan) return;
  gameSedangBerjalan = false;
  isGameActive = false;
  hentikanTimer();

  if (modalTitle) {
    modalTitle.textContent = menang ? "FINISH! Target Tercapai" : "GAME OVER";
  }

  if (modalStats) {
    const statusWaktu = menang
      ? `Sisa waktu: ${sisaWaktu} detik`
      : catatanTambahan || "Waktu habis sebelum semua angka selesai diklik.";
    modalStats.textContent = `${pemainAktif} | ${LABEL_LEVEL[levelAktif]} — ${statusWaktu}`;
  }

  if (resultModal) {
    resultModal.classList.remove("hidden");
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

if (btnRestart) {
  btnRestart.addEventListener("click", function () {
    window.location.reload();
  });
}

if (btnLogout) {
  btnLogout.addEventListener("click", function () {
    hentikanTimer();
    sessionStorage.removeItem("sg_username");
    sessionStorage.removeItem("sg_level");
    window.location.href = "index.html";
  });
}
