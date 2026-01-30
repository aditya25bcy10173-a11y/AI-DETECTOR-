const GOOGLE_API_KEY = "YOUR_GOOGLE_API_KEY";
const MAX_MARKS = 6.666;

const questions = [
    {
        q: "Have you noticed unexplained weight loss recently?",
        options: ["Yes", "Sometimes", "Rarely", "No"],
        risk: [1, 0.7, 0.4, 0]
    },
    {
        q: "Do you feel persistent fatigue not relieved by rest?",
        options: ["Daily", "Often", "Sometimes", "No"],
        risk: [1, 0.7, 0.4, 0]
    },
    {
        q: "Have you found any unexplained lumps on your body?",
        options: ["Yes", "Unsure", "Rarely", "No"],
        risk: [1, 0.7, 0.4, 0]
    },
    {
        q: "Do you smoke or use tobacco?",
        options: ["Regularly", "Occasionally", "Quit", "Never"],
        risk: [1, 0.6, 0.3, 0]
    },
    {
        q: "Any family history of cancer?",
        options: ["Immediate family", "Extended family", "Unsure", "No"],
        risk: [1, 0.6, 0.3, 0]
    },
    {
        q: "Do you experience abnormal bleeding?",
        options: ["Often", "Sometimes", "Rarely", "No"],
        risk: [1, 0.7, 0.4, 0]
    },
    {
        q: "Persistent cough for more than 3 weeks?",
        options: ["Yes", "Sometimes", "Rarely", "No"],
        risk: [1, 0.6, 0.3, 0]
    },
    {
        q: "Do you have difficulty swallowing?",
        options: ["Often", "Sometimes", "Rarely", "No"],
        risk: [1, 0.6, 0.3, 0]
    },
    {
        q: "Changes in bowel habits?",
        options: ["Yes", "Sometimes", "Rarely", "No"],
        risk: [1, 0.6, 0.3, 0]
    },
    {
        q: "Do skin changes worry you?",
        options: ["Yes", "Unsure", "Rarely", "No"],
        risk: [1, 0.6, 0.3, 0]
    },
    {
        q: "Have you had regular cancer screenings?",
        options: ["Never", "Irregular", "Sometimes", "Yes"],
        risk: [1, 0.6, 0.3, 0]
    },
    {
        q: "Do you consume alcohol frequently?",
        options: ["Yes", "Moderate", "Occasional", "No"],
        risk: [0.8, 0.6, 0.3, 0]
    },
    {
        q: "Have you had night sweats or unexplained fever?",
        options: ["Often", "Sometimes", "Rarely", "No"],
        risk: [0.8, 0.6, 0.3, 0]
    },
    {
        q: "Are you above 50 years of age?",
        options: ["Above 60", "50–60", "Below 50", "Prefer not to say"],
        risk: [1, 0.7, 0.4, 0]
    },
    {
        q: "Have symptoms lasted more than 3 months?",
        options: ["Yes", "Unsure", "Occasional", "No"],
        risk: [1, 0.6, 0.3, 0]
    }
];

let current = 0;
let score = 0;

function loadQuestion() {
    document.getElementById("question").innerText = `Q${current + 1}. ${questions[current].q}`;
    document.querySelectorAll(".option").forEach((btn, i) => {
        btn.innerText = questions[current].options[i];
    });
    speakQuestion();
}

function speakQuestion() {
    const utter = new SpeechSynthesisUtterance(questions[current].q);
    utter.rate = 0.9;
    speechSynthesis.cancel();
    speechSynthesis.speak(utter);
}

function selectAnswer(index) {
    score += questions[current].risk[index] * MAX_MARKS;
    current++;
    current < questions.length ? loadQuestion() : showResult();
}

function showResult() {
    document.getElementById("quiz-box").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");

    const percentage = (score / 100.00) * 100;
    const meter = document.getElementById("meter-fill");

    meter.style.width = percentage + "%";

    let riskText = "Low Risk", color = "green";
    if (score > 50) { riskText = "High Risk"; color = "red"; }
    else if (score > 30) { riskText = "Medium Risk"; color = "orange"; }

    meter.style.background = color;
    document.getElementById("risk-label").innerText = riskText;
    document.getElementById("score").innerText = `Risk Score: ${score.toFixed(2)} / 100.00`;
    document.getElementById("status").innerText =
        score > 50 ? "⚠️ Consult an Oncologist" : "✅ Low Risk Detected";
}

// PDF
function downloadPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.text("Cancer Risk Medical Report", 20, 20);
    doc.text(`Risk Score: ${score.toFixed(2)} / 100.00`, 20, 40);
    doc.text("Disclaimer: This is not a diagnosis.", 20, 60);
    doc.save("Cancer_Risk_Report.pdf");
}

// GOOGLE PLACES API
function findDoctorsAdvanced() {
    navigator.geolocation.getCurrentPosition(pos => {
        const type = document.getElementById("hospitalType").value;
        const keyword =
            type === "government" ? "government cancer hospital" :
            type === "private" ? "private cancer hospital" :
            "cancer hospital";

        const url = `
https://maps.googleapis.com/maps/api/place/nearbysearch/json
?location=${pos.coords.latitude},${pos.coords.longitude}
&radius=5000&type=hospital&keyword=${keyword}
&key=${GOOGLE_API_KEY}`;

        fetch(`https://corsproxy.io/?${encodeURIComponent(url)}`)
            .then(res => res.json())
            .then(data => showHospitals(data.results));
    });
}

function showHospitals(hospitals) {
    const list = document.getElementById("hospitalList");
    list.innerHTML = "";
    hospitals.slice(0,5).forEach(h => {
        const li = document.createElement("li");
        li.innerHTML = `<strong>${h.name}</strong><br>${h.vicinity}`;
        li.onclick = () =>
            window.open(`https://www.google.com/maps/place/?q=place_id=${h.place_id}`, "_blank");
        list.appendChild(li);
    });
}

loadQuestion();
