const loginForm = document.getElementById("login-form");
const usernameInput = document.getElementById("username-input");
const passwordInput = document.getElementById("password-input");
const errorMsg = document.getElementById("error-msg");
const togglePassword = document.getElementById("toggle-password");
const ikonMataBuka = document.getElementById("ikon-mata-buka");
const ikonMataTutup = document.getElementById("ikon-mata-tutup");

if (togglePassword && passwordInput) {
  togglePassword.addEventListener("click", function () {
    const tersembunyi = passwordInput.type === "password";
    passwordInput.type = tersembunyi ? "text" : "password";

    ikonMataBuka.classList.toggle("sembunyi", tersembunyi);
    ikonMataTutup.classList.toggle("sembunyi", !tersembunyi);
  });
}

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

    const selectedLevelRadio = document.querySelector('input[name="level"]:checked');
    const level = selectedLevelRadio ? selectedLevelRadio.value : "easy";

    if (!username || !password) {
      alert("Username dan password wajib diisi!");
      tampilkanError("Username dan password wajib diisi.");
      return;
    }

    if (password.length < 8) {
      alert("Password minimal harus 8 karakter!");
      tampilkanError("Password minimal harus 8 karakter.");
      return;
    }

    // Validasi password yang sudah ditentukan temanmu
/*   if (password !== "wisnu ganteng") {
      alert("Password salah! Silakan coba lagi.");
      tampilkanError("Password salah!");
      passwordInput.value = ""; // Kosongkan kolom password agar mudah diketik ulang
      passwordInput.focus();
      return;
    }
*/

    sembunyikanError();
    sessionStorage.setItem("sg_username", username);
    sessionStorage.setItem("sg_level", level);

    window.location.href = "game.html";
  });
}
