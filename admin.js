if (localStorage.getItem("adminLoggedIn") !== "true") {
    window.location.href = "admin-login.html";
}
const reports = JSON.parse(localStorage.getItem("reports")) || [];

document.getElementById("total").innerText = reports.length;

let high = 0, medium = 0, low = 0;

reports.forEach(r => {
    if (r.risk === "High Risk") high++;
    else if (r.risk === "Medium Risk") medium++;
    else low++;
});

document.getElementById("high").innerText = high;
document.getElementById("medium").innerText = medium;
document.getElementById("low").innerText = low;

const table = document.getElementById("reportTable");
reports.slice().reverse().forEach(r => {
    const row = document.createElement("tr");
    row.innerHTML = `
        <td>${r.date}</td>
        <td>${r.score}</td>
        <td>${r.risk}</td>
    `;
    table.appendChild(row);
});

function clearData() {
    if (confirm("Are you sure? This will delete all reports.")) {
        localStorage.removeItem("reports");
        location.reload();
    }
}
function logout() {
    localStorage.removeItem("adminLoggedIn");
    window.location.href = "admin-login.html";
}

