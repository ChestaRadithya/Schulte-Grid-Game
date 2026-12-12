// TRANSLATION DICTIONARY
const TRANSLATIONS = {
  id: {
    lbl_username: "USERNAME",
    ph_username: "Username",
    lbl_password: "PASSWORD",
    ph_password: "Password",
    lbl_level: "LEVEL",
    lvl_easy: "EASY",
    lvl_medium: "MEDIUM",
    lvl_hard: "HARD",
    btn_start: "MULAI",
    stg_title: "PENGATURAN",
    stg_language: "BAHASA / LANGUAGE",
    stg_theme: "WARNA TEMA / ACCENT COLOR",
    stg_done: "SELESAI",
    
    // Game HUD & End Modals
    hud_player: "PEMAIN",
    hud_level: "LEVEL",
    hud_target: "CARI ANGKA",
    hud_time: "WAKTU",
    hud_exit: "KELUAR",
    modal_finish: "FINISH!",
    modal_gameover: "GAME OVER",
    modal_time_spent: "WAKTU PENYELESAIAN",
    btn_play_again: "MAIN LAGI",
    btn_change_level: "GANTI LEVEL",
    btn_change_account: "GANTI AKUN",
    success_msg: (name, lvl) => `Hebat ${name}, semua angka level ${lvl.toUpperCase()} selesai tepat waktu!`,
    timeout_msg: "Waktu habis sebelum semua angka selesai diurutkan.",
    lives_out_msg: "Kesempatan habis (3x salah klik)!",

    // About Page
    abt_title: "TENTANG GAME",
    abt_q1: "Apa itu Schulte Grid?",
    abt_a1: "Schulte Grid adalah sebuah papan acak berisi angka yang dirancang oleh psikiater dan psikoterapis Jerman, <strong>Walter Schulte</strong>. Awalnya alat ini digunakan dalam psikodiagnostik untuk mempelajari sifat atensi dan kecepatan pencarian visual.",
    abt_q2: "Cara Bermain",
    abt_a2: "Pemain harus mencari dan mengklik angka secara berurutan mulai dari <strong>angka 1</strong> hingga angka terbesar secepat mungkin tanpa mengalihkan pandangan dari tengah grid. Latihlah fokus periferal, kecepatan mata, dan ketangkasan kognitif Anda!",
    abt_back: "KEMBALI KE LOGIN"
  },
  en: {
    lbl_username: "USERNAME",
    ph_username: "Username",
    lbl_password: "PASSWORD",
    ph_password: "Password",
    lbl_level: "LEVEL",
    lvl_easy: "EASY",
    lvl_medium: "MEDIUM",
    lvl_hard: "HARD",
    btn_start: "START",
    stg_title: "SETTINGS",
    stg_language: "LANGUAGE / BAHASA",
    stg_theme: "ACCENT COLOR / WARNA TEMA",
    stg_done: "DONE",
    
    // Game HUD & End Modals
    hud_player: "PLAYER",
    hud_level: "LEVEL",
    hud_target: "FIND NUMBER",
    hud_time: "TIME",
    hud_exit: "EXIT",
    modal_finish: "FINISH!",
    modal_gameover: "GAME OVER",
    modal_time_spent: "COMPLETION TIME",
    btn_play_again: "PLAY AGAIN",
    btn_change_level: "CHANGE LEVEL",
    btn_change_account: "CHANGE ACCOUNT",
    success_msg: (name, lvl) => `Great job ${name}, all numbers in ${lvl.toUpperCase()} level completed on time!`,
    timeout_msg: "Time ran out before all numbers were sorted.",
    lives_out_msg: "Out of lives (3 incorrect clicks)!",

    // About Page
    abt_title: "ABOUT GAME",
    abt_q1: "What is a Schulte Grid?",
    abt_a1: "A Schulte Grid is a grid of randomly distributed numbers created by German psychiatrist and psychotherapist <strong>Walter Schulte</strong>. Originally developed for psychodiagnostics, it is used to study attention properties and visual search speed.",
    abt_q2: "How to Play",
    abt_a2: "Players must locate and click numbers sequentially starting from <strong>number 1</strong> up to the highest number as fast as possible without losing focus from the grid center. Train your peripheral vision, eye speed, and cognitive agility!",
    abt_back: "BACK TO LOGIN"
  }
};

// GLOBAL THEME & LANGUAGE INITIALIZER
function hexToRgba(hex, alpha) {
  let c = hex.replace("#", "");
  if (c.length === 3) {
    c = c.split("").map(char => char + char).join("");
  }
  const num = parseInt(c, 16);
  return `rgba(${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}, ${alpha})`;
}

function adjustBrightness(hex, percent) {
  let c = hex.replace("#", "");
  if (c.length === 3) {
    c = c.split("").map(char => char + char).join("");
  }
  let num = parseInt(c, 16);
  let r = (num >> 16) + percent;
  let g = ((num >> 8) & 0x00ff) + percent;
  let b = (num & 0x0000ff) + percent;
  r = Math.min(255, Math.max(0, r));
  g = Math.min(255, Math.max(0, g));
  b = Math.min(255, Math.max(0, b));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

function getSavedTheme() {
  return localStorage.getItem("sg_theme") || "#38bdf8";
}

function getSavedLang() {
  return localStorage.getItem("sg_lang") || "id";
}

function applyTheme(colorOrPreset) {
  let accent = "#38bdf8";
  let hover = "#7dd3fc";
  let dark = "#0284c7";
  let glow = "rgba(56, 189, 248, 0.12)";

  const presets = {
    cyan: "#38bdf8",
    emerald: "#10b981",
    amber: "#fbbf24",
    violet: "#a78bfa"
  };

  if (presets[colorOrPreset]) {
    accent = presets[colorOrPreset];
    document.documentElement.removeAttribute("data-theme");
  } else if (colorOrPreset.startsWith("#")) {
    accent = colorOrPreset;
    document.documentElement.removeAttribute("data-theme");
  } else {
    accent = presets.cyan;
  }

  hover = adjustBrightness(accent, 35);
  dark = adjustBrightness(accent, -35);
  glow = hexToRgba(accent, 0.12);

  const root = document.documentElement;
  root.style.setProperty("--accent", accent);
  root.style.setProperty("--accent-hover", hover);
  root.style.setProperty("--accent-dark", dark);
  root.style.setProperty("--accent-glow", glow);

  localStorage.setItem("sg_theme", accent);
}

function applyLanguage(lang) {
  document.documentElement.setAttribute("lang", lang);
  localStorage.setItem("sg_lang", lang);

  // Translate all elements with data-i18n
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
      el.innerHTML = TRANSLATIONS[lang][key];
    }
  });

  // Translate placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
      el.placeholder = TRANSLATIONS[lang][key];
    }
  });
}

// SETTINGS MODAL CONTROLLER
document.addEventListener("DOMContentLoaded", () => {
  const currentTheme = getSavedTheme();
  const currentLang = getSavedLang();

  applyTheme(currentTheme);
  applyLanguage(currentLang);

  // Sync settings UI controls if present
  const langRadio = document.querySelector(`input[name="lang"][value="${currentLang}"]`);
  if (langRadio) langRadio.checked = true;

  const colorPicker = document.getElementById("custom-color-picker");
  const colorText = document.getElementById("custom-color-text");

  const isPreset = ["#38bdf8", "#10b981", "#fbbf24", "#a78bfa"].includes(currentTheme) || ["cyan", "emerald", "amber", "violet"].includes(currentTheme);
  const activeHex = currentTheme.startsWith("#") ? currentTheme : (
    currentTheme === "emerald" ? "#10b981" :
    currentTheme === "amber" ? "#fbbf24" :
    currentTheme === "violet" ? "#a78bfa" : "#38bdf8"
  );

  if (colorPicker) colorPicker.value = activeHex;
  if (colorText) colorText.value = activeHex;

  document.querySelectorAll(".swatch-warna").forEach(swatch => {
    const choice = swatch.getAttribute("data-theme-choice");
    const swatchHex = choice === "emerald" ? "#10b981" : choice === "amber" ? "#fbbf24" : choice === "violet" ? "#a78bfa" : "#38bdf8";
    if (currentTheme === choice || currentTheme === swatchHex) {
      swatch.classList.add("aktif");
    } else {
      swatch.classList.remove("aktif");
    }
  });

  // Modal elements
  const btnSettings = document.getElementById("btn-settings");
  const modalSettings = document.getElementById("modal-settings");
  const btnTutupSettings = document.getElementById("btn-tutup-settings");
  const btnSimpanSettings = document.getElementById("btn-simpan-settings");

  if (btnSettings && modalSettings) {
    btnSettings.addEventListener("click", () => {
      modalSettings.classList.add("aktif");
    });
  }

  const tutupModalSettings = () => {
    if (modalSettings) modalSettings.classList.remove("aktif");
  };

  if (btnTutupSettings) btnTutupSettings.addEventListener("click", tutupModalSettings);
  if (btnSimpanSettings) btnSimpanSettings.addEventListener("click", tutupModalSettings);
  if (modalSettings) {
    modalSettings.addEventListener("click", (e) => {
      if (e.target === modalSettings) tutupModalSettings();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalSettings) {
      modalSettings.classList.remove("aktif");
    }
  });

  // Live Swatch Click
  document.querySelectorAll(".swatch-warna").forEach(swatch => {
    swatch.addEventListener("click", () => {
      const choice = swatch.getAttribute("data-theme-choice");
      const hex = choice === "emerald" ? "#10b981" : choice === "amber" ? "#fbbf24" : choice === "violet" ? "#a78bfa" : "#38bdf8";
      applyTheme(choice);

      if (colorPicker) colorPicker.value = hex;
      if (colorText) colorText.value = hex;

      document.querySelectorAll(".swatch-warna").forEach(s => s.classList.remove("aktif"));
      swatch.classList.add("aktif");
    });
  });

  // Color Picker & Text Input
  if (colorPicker) {
    colorPicker.addEventListener("input", (e) => {
      const val = e.target.value;
      if (colorText) colorText.value = val;
      applyTheme(val);
      document.querySelectorAll(".swatch-warna").forEach(s => s.classList.remove("aktif"));
    });
  }

  if (colorText) {
    colorText.addEventListener("input", (e) => {
      let val = e.target.value.trim();
      if (!val.startsWith("#")) val = "#" + val;
      if (/^#[0-9A-Fa-f]{6}$/.test(val)) {
        if (colorPicker) colorPicker.value = val;
        applyTheme(val);
        document.querySelectorAll(".swatch-warna").forEach(s => s.classList.remove("aktif"));
      }
    });
  }

  // Live Language Radio Change
  document.querySelectorAll('input[name="lang"]').forEach(radio => {
    radio.addEventListener("change", (e) => {
      const lang = e.target.value;
      if (lang) applyLanguage(lang);
    });
  });
});
