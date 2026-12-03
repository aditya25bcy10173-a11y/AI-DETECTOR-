# EarlyDetect AI — Symptom Questionnaire Prototype

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:0F172A,35:1D4ED8,70:7C3AED,100:DB2777&height=190&section=header&text=EarlyDetect+AI+%E2%80%94+Symptom+Questionnaire+Prototype&fontSize=34&fontColor=FFFFFF&fontAlignY=38&animation=fadeIn" alt="EarlyDetect AI — Symptom Questionnaire Prototype banner" width="100%">
</p>

<p align="center">
  <a href="https://github.com/aditya25bcy10173-a11y/AI-DETECTOR-"><img src="https://img.shields.io/github/stars/aditya25bcy10173-a11y/AI-DETECTOR-?style=for-the-badge&logo=github&label=STARS&color=F59E0B" alt="GitHub stars"></a>
  <a href="https://github.com/aditya25bcy10173-a11y/AI-DETECTOR-/fork"><img src="https://img.shields.io/github/forks/aditya25bcy10173-a11y/AI-DETECTOR-?style=for-the-badge&logo=github&color=0EA5E9" alt="GitHub forks"></a>
  <a href="https://github.com/aditya25bcy10173-a11y/AI-DETECTOR-/issues"><img src="https://img.shields.io/github/issues/aditya25bcy10173-a11y/AI-DETECTOR-?style=for-the-badge&color=8B5CF6" alt="Open issues"></a>
</p>


A browser-based health-awareness prototype with separate questionnaire flows for cancer-related warning signs and arthritis-related symptoms. It calculates a rule-based score from user-selected answers, displays a risk band, and can generate a simple PDF summary.

<p align="center">
  <img src="https://img.shields.io/badge/Frontend-HTML%20%7C%20CSS%20%7C%20JavaScript-E34F26?logo=html5&logoColor=white" alt="Frontend">
  <img src="https://img.shields.io/badge/Interface-Vanilla%20JavaScript-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Type-Prototype-64748B" alt="Prototype">
</p>

## Important medical disclaimer

**This project is not an AI diagnostic system and must not be used to diagnose, rule out, or estimate an individual's actual risk of cancer or arthritis.** The current JavaScript implements manually assigned answer weights and threshold-based labels; it does not load a trained machine-learning model or validated clinical scoring model. Results are for software demonstration only. Anyone with symptoms or health concerns should seek advice from a qualified healthcare professional.

## Current functionality

- Separate cancer-related and arthritis-related symptom questionnaires.
- Multiple-choice answers with manually assigned weights.
- A cumulative score and simple low / medium / high labels.
- Browser speech synthesis to read questions aloud.
- Local browser storage for questionnaire report history in the cancer flow.
- PDF report generation using the browser-side jsPDF library.
- Hospital lookup flow using browser geolocation and a Google Maps / Places integration placeholder.

## Questionnaire flow

```mermaid
flowchart TD
    A[Open application] --> B[Choose questionnaire]
    B --> C[Answer symptom questions]
    C --> D[Add predefined answer weights]
    D --> E{More questions?}
    E -->|Yes| C
    E -->|No| F[Calculate questionnaire score]
    F --> G[Display illustrative score band]
    G --> H[Optional PDF summary]
```

## Project structure

```text
.
├── index.html          # Login screen
├── main.html           # Main application entry point
├── Cancer.html         # Cancer questionnaire UI
├── Arthritis.html      # Arthritis questionnaire UI
├── cancer.js           # Cancer questionnaire scoring and UI logic
├── arthritis.js        # Arthritis questionnaire scoring and UI logic
├── app.js              # Login form behavior
├── auth.js             # Authentication-related browser logic
├── admin.html          # Admin interface
├── admin.js            # Admin interface behavior
├── report.html         # Report view
├── report.js           # Report behavior
└── *.css               # Page styles
```

## Run locally

This is a static browser application. From the repository root, start a local static server, for example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` and navigate through the application entry page. Some browser APIs, such as geolocation, require localhost or a secure HTTPS origin and user permission.

## Configuration

The JavaScript contains placeholder strings for external Google API credentials. Before enabling a Places integration:

1. Create a restricted API key in the Google Cloud console.
2. Restrict the key to the exact APIs and allowed website origins.
3. Do not commit real keys to source control.
4. Prefer a server-side proxy for services that require a secret key.

## Known limitations and recommended next steps

- The questionnaire weights and score thresholds are not clinically validated.
- No trained ML model or clinical dataset is present in the inspected project files.
- The login page currently redirects in client-side JavaScript; it is not evidence of secure authentication by itself.
- Add automated tests for score calculation and questionnaire transitions.
- Add privacy and consent information before collecting or storing any real user health information.
- Clearly label any external hospital-search results and verify the source and availability.

## License

No license file was identified during this README refresh.