const API_KEY = "YOUR_GOOGLE_PLACES_API_KEY";
const MARKS = 6.666;

const questions = [
 {q:"Unexplained weight loss?", o:["Yes","Sometimes","Rarely","No"], r:[1,.7,.4,0]},
 {q:"Persistent fatigue?", o:["Daily","Often","Sometimes","No"], r:[1,.7,.4,0]},
 {q:"Any new lump or swelling?", o:["Yes","Unsure","Rarely","No"], r:[1,.7,.4,0]},
 {q:"Smoking or tobacco use?", o:["Regular","Occasional","Quit","Never"], r:[1,.6,.3,0]},
 {q:"Family history of cancer?", o:["Close","Distant","Unsure","No"], r:[1,.6,.3,0]},
 {q:"Unusual bleeding?", o:["Often","Sometimes","Rare","No"], r:[1,.7,.4,0]},
 {q:"Persistent cough >3 weeks?", o:["Yes","Sometimes","Rare","No"], r:[1,.6,.3,0]},
 {q:"Difficulty swallowing?", o:["Often","Sometimes","Rare","No"], r:[1,.6,.3,0]},
 {q:"Bowel habit changes?", o:["Yes","Sometimes","Rare","No"], r:[1,.6,.3,0]},
 {q:"Skin mole changes?", o:["Yes","Unsure","Rare","No"], r:[1,.6,.3,0]},
 {q:"Regular cancer screening?", o:["Never","Irregular","Sometimes","Yes"], r:[1,.6,.3,0]},
 {q:"Alcohol consumption?", o:["High","Moderate","Low","None"], r:[.8,.6,.3,0]},
 {q:"Night sweats/fever?", o:["Often","Sometimes","Rare","No"], r:[.8,.6,.3,0]},
 {q:"Age group?", o:["60+","50–60","Below 50","NA"], r:[1,.7,.4,0]},
 {q:"Symptoms >3 months?", o:["Yes","Unsure","Occasional","No"], r:[1,.6,.3,0]}
];

let i = 0, score = 0;

const qEl = document.getElementById("question");
const optBtns = document.querySelectorAll("#options button");

function load() {
    qEl.innerText = `Q${i+1}. ${questions[i].q}`;
    optBtns.forEach((b,j)=>b.innerText=questions[i].o[j]);
    speak();
}

function speak() {
    speechSynthesis.cancel();
    speechSynthesis.speak(new SpeechSynthesisUtterance(questions[i].q));
}

function answer(n) {
    score += questions[i].r[n] * MARKS;
    i++;
    i < questions.length ? load() : showResult();
}

function showResult() {
    document.getElementById("quiz").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");

    const percent = (score/100)*100;
    const fill = document.getElementById("fill");

    fill.style.width = percent + "%";

    let text="Low Risk", color="green";
    if(score>50){ text="⚠️ High Risk"; color="red"; }
    else if(score>30){ text="Medium Risk"; color="orange"; }

    fill.style.background = color;
    document.getElementById("riskText").innerText = text;
    document.getElementById("scoreText").innerText =
        `Score: ${score.toFixed(2)} / 100`;
     let reports = JSON.parse(localStorage.getItem("reports")) || [];
reports.push({
    date: new Date().toLocaleString(),
    score: score.toFixed(2),
    risk:
        score > 50 ? "High Risk" :
        score > 30 ? "Medium Risk" : "Low Risk"
});
localStorage.setItem("reports", JSON.stringify(reports));
   
}

function downloadPDF() {
    const {jsPDF} = window.jspdf;
    const pdf = new jsPDF();
    pdf.text("Cancer Risk Medical Report",20,20);
    pdf.text(`Score: ${score.toFixed(2)}/100`,20,40);
    pdf.text("This is a screening tool, not a diagnosis.",20,60);
    pdf.save("Cancer_Report.pdf");
}

function findHospitals() {
    navigator.geolocation.getCurrentPosition(pos=>{
        const type=document.getElementById("hospitalType").value;
        const keyword = type==="government"
            ? "government cancer hospital"
            : type==="private"
            ? "private cancer hospital"
            : "cancer hospital";

        const url=`https://maps.googleapis.com/maps/api/place/nearbysearch/json
?location=${pos.coords.latitude},${pos.coords.longitude}
&radius=5000&type=hospital&keyword=${keyword}&key=${API_KEY}`;

        fetch("https://corsproxy.io/?"+encodeURIComponent(url))
            .then(r=>r.json())
            .then(d=>showHospitals(d.results));
    });
}

function showHospitals(list) {
    const ul=document.getElementById("hospitalList");
    ul.innerHTML="";
    list.slice(0,5).forEach(h=>{
        const li=document.createElement("li");
        li.innerHTML=`<b>${h.name}</b><br>${h.vicinity}`;
        li.onclick=()=>window.open(
            `https://www.google.com/maps/place/?q=place_id=${h.place_id}`,"_blank"
        );
        ul.appendChild(li);
    });
}

load();
