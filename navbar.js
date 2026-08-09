document.addEventListener("DOMContentLoaded", () => {
  const navAuth = document.getElementById("nav-auth");
  const authBtn = document.getElementById("auth-btn");
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (currentUser) {
    const initial = currentUser.email.charAt(0).toUpperCase();

    navAuth.replaceChildren();

    const avatar = document.createElement("div");
    avatar.id = "user-avatar";
    avatar.title = `${currentUser.email} (Klik untuk Logout)`;
    avatar.textContent = initial;

    avatar.className =
      "w-9 h-9 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-sm cursor-pointer hover:opacity-80 transition";

    avatar.addEventListener("click", () => {
      if (confirm("Apakah kamu ingin logout?")) {
        localStorage.removeItem("currentUser");
        window.location.reload();
      }
    });
    navAuth.appendChild(avatar);

    } else {
      authBtn.addEventListener("click", () => {
        window.location.href = "auth/login.html";
      });
    }
});