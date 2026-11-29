const loginForm = document.getElementById("login-form");
const usernameInput = document.getElementById("username-input");
const passwordInput = document.getElementById("password-input");
const levelSelect = document.getElementById("level-select");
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
    const level = levelSelect ? levelSelect.value : "easy";

    if (!username || !password) {
      tampilkanError("Username dan password wajib diisi.");
      return;
    }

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
