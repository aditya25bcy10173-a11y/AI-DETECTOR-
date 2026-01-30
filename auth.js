const ADMIN_USER = "AK07";
const ADMIN_PASS = "Adity@78";

function login() {
    const u = document.getElementById("username").value;
    const p = document.getElementById("password").value;
    const err = document.getElementById("error");

    if (u === ADMIN_USER && p === ADMIN_PASS) {
        localStorage.setItem("adminLoggedIn", "true");
        window.location.href = "admin.html";
    } else {
        err.innerText = "❌ Invalid username or password";
    }
}
