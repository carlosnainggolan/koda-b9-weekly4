document.addEventListener("DOMContentLoaded", () => {
  const signupForm = document.getElementById("signup-form");

  const emailExistsError = document.getElementById("email-exists-error");
  const passMismatchError = document.getElementById("pass-mismatch-error");

  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("signup-email").value.trim();
    const password = document.getElementById("signup-password").value;
    const confirmPassword = document.getElementById("signup-confirm-password").value;

    if (password !== confirmPassword) {
      passMismatchError.classList.remove("hidden");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const isEmailExist = users.some((user) => user.email === email);

    if (isEmailExist) {
      emailExistsError.classList.remove("hidden");
      return;
    }

    const newUser = {
      email: email,
      password: password,
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Pendaftaran berhasil! Silakan login dengan akun kamu.");
    window.location.href = "login.html";
  });
});