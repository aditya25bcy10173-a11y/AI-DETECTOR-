const GOOGLE_API_KEY = "YOUR_GOOGLE_API_KEY";
const MAX_MARKS = 6.666;

const questions = [
    { q: "Do you experience joint pain regularly?", o: ["Daily", "Often", "Sometimes", "No"], r: [1,0.7,0.4,0]},
    { q: "Do your joints feel stiff in the morning?", o: [">1 hour", "30–60 min", "Few minutes", "No"], r: [1,0.7,0.4,0]},
    { q: "Do you hear cracking sounds in joints?", o: ["Often", "Sometimes", "Rarely", "No"], r: [0.8,0.6,0.3,0]},
    { q: "Is there swelling in joints?", o: ["Severe", "Moderate", "Mild", "None"], r: [1,0.7,0.4,0]},
    { q: "Do joints feel warm or red?", o: ["Often", "Sometimes", "Rarely", "No"], r: [1,0.6,0.3,0]},
    { q: "Any difficulty walking or climbing stairs?", o: ["Yes", "Sometimes", "Rarely", "No"], r: [1,0.6,0.3,0]},
    { q: "Does pain increase in cold weather?", o: ["Yes", "Sometimes", "Rarely", "No"], r: [0.8,0.6,0.3,0]},
    { q: "Do you feel joint weakness?", o: ["Often", "Sometimes", "Rarely", "No"], r: [0.8,0.6,0.3,0]},
    { q: "Any family history of arthritis?", o: ["Yes", "Unsure", "Distant", "No"], r: [1,0.6,0.3,0]},
    { q: "Do you have limited joint movement?", o: ["Yes", "Sometimes", "Rarely", "No"], r: [1,0.6,0.3,0]},
    { q: "Do joints pain after rest?", o: ["Yes", "Sometimes", "Rarely", "No"], r: [0.9,0.6,0.3,0]},
    { q: "Any joint deformity noticed?", o: ["Yes", "Unsure", "Rarely", "No"], r: [1,0.6,0.3,0]},
    { q: "Are you overweight?", o: ["Yes", "Slightly", "No", "Healthy"], r: [0.8,0.6,0.3,0]},
    { q: "Age above 45 years?", o: ["Above 60", "45–60", "Below 45", "Prefer not to say"], r: [1,0.7,0.4,0]},
    { q: "Symptoms lasting more than 6 months?", o: ["Yes", "Unsure", "Occasional", "No"], r: [1,0.6,0.3,0]}
];

let index = 0;
let score = 0;

function loadQuestion() {
    document.getElementById("question").innerText =
        `Q${index+1}. ${questions[index].q}`;
    document.querySelectorAll(".option").forEach((btn,i)=>{
        btn.innerText = questions[index].o[i];
    });
    speakQuestion();
}

function speakQuestion() {
    const u = new SpeechSynthesisUtterance(questions[index].q);
    u.rate = 0.9;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
}

function selectAnswer(i) {
    score += questions[index].r[i] * MAX_MARKS;
    index++;
    index < questions.length ? loadQuestion() : showResult();
}

function showResult() {
    document.getElementById("quiz-box").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");

    const percent = (score / 99.99) * 100;
    const meter = document.getElementById("meter-fill");

    meter.style.width = percent + "%";

    let text = "Low Risk", color="green";
    if(score>50){ text="High Risk"; color="red";}
    else if(score>30){ text="Moderate Risk"; color="orange";}

    meter.style.background = color;
    document.getElementById("risk-label").innerText = text;
    document.getElementById("score").innerText =
        `Risk Score: ${score.toFixed(2)} / 99.99`;
    document.getElementById("status").innerText =
        score>50 ? "⚠️ Consult an Orthopedic Doctor" : "✅ You are OK";
}

function downloadPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.text("Arthritis Risk Medical Report",20,20);
    doc.text(`Risk Score: ${score.toFixed(2)} / 99.99`,20,40);
    doc.text("Note: This is a screening tool, not diagnosis.",20,60);
    doc.save("Arthritis_Report.pdf");
}

function findDoctors() {
    navigator.geolocation.getCurrentPosition(pos=>{
        const url =
`https://maps.googleapis.com/maps/api/place/nearbysearch/json
?location=${pos.coords.latitude},${pos.coords.longitude}
&radius=5000&type=hospital&keyword=orthopedic
&key=${GOOGLE_API_KEY}`;

        fetch(`https://corsproxy.io/?${encodeURIComponent(url)}`)
        .then(r=>r.json())
        .then(d=>showHospitals(d.results));
    });
}

function showHospitals(h) {
    const ul=document.getElementById("hospitalList");
    ul.innerHTML="";
    h.slice(0,5).forEach(x=>{
        const li=document.createElement("li");
        li.innerHTML=`<b>${x.name}</b><br>${x.vicinity}`;
        li.onclick=()=>window.open(
            `https://www.google.com/maps/place/?q=place_id=${x.place_id}`,
            "_blank"
        );
        ul.appendChild(li);
    });
}

loadQuestion();
