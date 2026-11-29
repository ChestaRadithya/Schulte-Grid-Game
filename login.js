const loginForm = document.getElementById("login-form");
const usernameInput = document.getElementById("username-input");
const passwordInput = document.getElementById("password-input");
const errorMsg = document.getElementById("error-msg");

function tampilkanError(pesan) {
  if (!errorMsg) return;
  errorMsg.textContent = pesan;
  errorMsg.classList.remove("hidden");
}

function sembunyikanError() {
  if (!errorMsg) return;
  errorMsg.textContent = "";
  errorMsg.classList.add("hidden");
}

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const username = usernameInput ? usernameInput.value.trim() : "";
    const password = passwordInput ? passwordInput.value.trim() : "";

    //Mengambil radio button level yang aktif (:checked) sesuai struktur index.html
    const selectedLevelRadio = document.querySelector('input[name="level"]:checked');
    const level = selectedLevelRadio ? selectedLevelRadio.value : "easy";

    // Mengecek apakah input user dan pass kosong
    if (!username || !password) {
      tampilkanError("Username dan password wajib diisi.");
      return;
    }
    
    // Mengecek apakah panjang password sudah 8 karakter atau lebih
    if (password.length < 8) {
      tampilkanError("Password minimal harus 8 karakter.");
      return;
    }

    sembunyikanError();
    sessionStorage.setItem("sg_username", username);
    sessionStorage.setItem("sg_level", level);

    window.location.href = "game.html";
  });
}