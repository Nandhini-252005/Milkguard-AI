document.addEventListener("DOMContentLoaded", () => {
  const auth = document.getElementById("authSection");
  if (!auth) return;

  if (getToken()) {
    auth.innerHTML = `<button class="btn" onclick="logout()">Logout</button>`;
  } else {
    auth.innerHTML = `<a href="login.html" class="btn">Login</a>`;
  }
});
