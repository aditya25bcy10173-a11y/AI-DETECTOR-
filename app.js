document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // Here you can add validation or API call later
  window.location.href = "main.html";
});

function togglePassword() {
  const pwd = document.getElementById("password");
  pwd.type = pwd.type === "password" ? "text" : "password";
}
