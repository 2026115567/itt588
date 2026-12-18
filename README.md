# Digital Privacy Permission Explorer (ITT588 Group Project)

A simple, responsive web app built with HTML, CSS, JavaScript, and Bootstrap for ITT588: Front-End Technologies. This app helps students learn how mobile app permissions (Location, Camera, Microphone, and Notifications) connect to app features before clicking Allow or Deny.

> **Simulation Notice:** All 12 apps in this project are fictional classroom scenarios. Your choices are simulated only. This app never asks for real device permissions, and all progress is saved locally in your browser.

* **Live Web App:** https://2026115567.github.io/itt588/
* **Canva Presentation:** `https://canva.link/mp01gcbi4mc9p28`

---

## Group Members

* **Group:** Group 7
* **Member 1:** Noraisha Soleha binti Shafirudin (2026130523) — `[Put role here]`
* **Member 2:** Muhammad Habibur Rahman bin Mizanur Rahman (2026115567) — `[Put role here]`
* **Member 3:** Nur Irdina Syafiqah binti Mohd Faisal (2026118813) — `[Put role here]`
* **Member 4:** Muhammad Ariff Imran bin Hazree (2026127499) — `[Put role here]`

---

## Technology Used

* **HTML5 & CSS3:** Clean page structure, layout, and Light / High Contrast themes.
* **Bootstrap:** Makes the app work well on both phones and laptops.
* **JavaScript:** Handles search, filters, permission checking, and saving rules.
* **JSON (`scenarios.json`):** Stores all 12 fictional app scenarios, permission requests, and feature dependencies.
* **localStorage (`itt588.privacy.v1`):** Keeps working drafts, saved reviews, and theme settings separate in the browser.

---

## How to Run Locally

Because this app loads data from `scenarios.json` using JavaScript `fetch()`, open it with a local server instead of double-clicking the HTML file.

* **Option 1 (VS Code Live Server):**
  Open the project folder in VS Code, right-click `index.html`, and select **Open with Live Server**.
* **Option 2 (Python local server):**
  Run this command inside the project folder:
  ```bash
  python -m http.server 8000
