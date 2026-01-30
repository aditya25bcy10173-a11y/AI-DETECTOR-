async function analyzeReport() {
    const file = document.getElementById("reportFile").files[0];
    if (!file) {
        alert("Please upload a report");
        return;
    }

    document.getElementById("loading").classList.remove("hidden");

    // STEP 1: OCR - Extract text
    const { data: { text } } = await Tesseract.recognize(
        file,
        'eng'
    );

    // STEP 2: Send text to AI Medical API
    analyzeWithAI(text);
}

async function analyzeWithAI(reportText) {

    // 🔑 Replace with your HuggingFace API Key
    const API_KEY = "YOUR_HUGGINGFACE_API_KEY";

    const response = await fetch(
        "https://api-inference.huggingface.co/models/facebook/bart-large-mnli",
        {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                inputs: reportText,
                parameters: {
                    candidate_labels: [
                        "normal health report",
                        "needs medical attention",
                        "critical medical condition"
                    ]
                }
            })
        }
    );

    const result = await response.json();
    showResult(result.labels[0]);
}

function showResult(label) {
    document.getElementById("loading").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");

    const status = document.getElementById("status");
    const explanation = document.getElementById("explanation");

    if (label.includes("critical")) {
        status.innerText = "🚨 CRITICAL CONDITION";
        status.style.color = "red";
        explanation.innerText =
            "Report indicates serious abnormalities. Immediate medical consultation recommended.";
    } 
    else if (label.includes("attention")) {
        status.innerText = "⚠️ NEEDS MEDICAL ATTENTION";
        status.style.color = "orange";
        explanation.innerText =
            "Some values are abnormal. Follow-up tests or doctor visit advised.";
    } 
    else {
        status.innerText = "✅ NORMAL";
        status.style.color = "green";
        explanation.innerText =
            "Report values appear within normal range. Maintain healthy routine.";
    }
}
