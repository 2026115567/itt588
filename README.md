# Digital Privacy Permission Explorer (ITT588 Group Project)

A simple, responsive web app built with HTML, CSS, JavaScript, and Bootstrap for ITT588: Front-End Technologies. This app helps students learn how mobile app permissions (Location, Camera, Microphone, and Notifications) connect to app features before clicking Allow or Deny.

> **Simulation Notice:** All 12 apps in this project are fictional classroom scenarios. Your choices are simulated only. This app never asks for real device permissions, and all progress is saved locally in your browser.

* **Live Web App:** https://2026115567.github.io/itt588/
* **Canva Presentation:** https://canva.link/mp01gcbi4mc9p28

---

## Group Members (ITT588 — Group 7)

| Name | Student ID | Role |
| :--- | :--- | :--- |
| Nur Irdina Syafiqah binti Mohd Faisal | 2026118813 | Home, About & Help, Reset Demo, accessibility checks |
| Muhammad Habibur Rahman bin Mizanur Rahman | 2026115567 | JSON scenarios (12 apps), Scenario Directory |
| Ariff Imran bin Hazree | 2026127499 | Scenario Details, README, testing & docs |
| Noraisha Soleha binti Shafirudin | 2026130523 | Workbench, My Reviews, Print CSS & review logic |

---

## Technology Used

* **HTML5 & CSS3:** Clean page structure, layout, and Light / High Contrast themes.
* **Bootstrap 5.0.2 (Local):** Makes the app work well on both phones and laptops.
* **Vanilla JavaScript:** Handles search, filters, permission checking, and saving rules.
* **JSON (`data/scenarios.json`):** Stores all 12 fictional app scenarios, permission requests, and feature dependencies.
* **localStorage (`itt588.privacy.v1`):** Keeps working drafts, saved reviews, and theme settings separate in the browser.

---

## How to Run Locally

Because this app loads data from `data/scenarios.json` using JavaScript `fetch()`, open it with a local server instead of double-clicking the HTML file.

* **Option 1 (VS Code Live Server):**
  * **Option 1 (VS Code Live Server):**
  Install the **Live Server** extension in VS Code, open the project folder, then click the **Go Live** button at the bottom right.
* **Option 2 (Python local server):**
  Run this command inside the project folder:
  ```bash
  python -m http.server 8000
  ```
  Then open `http://localhost:8000` in your browser.

---

## How to Reset Demo Data

* Click the **Reset Demo** button in the app and confirm, **or**
* Open Browser DevTools (`F12`) -> **Application** -> **Local Storage** -> delete the key `itt588.privacy.v1`, then refresh the page.

---

## Project Directory

```text
├── css/
│   ├── bootstrap.min.css         # Local Bootstrap 5 CSS
│   └── style.css                 # Custom styles, Print CSS & High Contrast theme
├── data/
│   └── scenarios.json            # Data for all 12 fictional app scenarios (A001–A012)
├── js/
│   ├── bootstrap.bundle.min.js   # Local Bootstrap 5 JS
│   └── common.js                 # Shared JS logic & localStorage handling
├── media/
│   ├── shield-lock-fill.svg      # App icon (SVG)
│   └── shield-lock-fill2.png     # App icon (PNG)
├── README.md                     # Project guide and setup notes
├── about.html                    # About & Help page
├── details.html                  # Scenario Details, permissions & feature dependencies
├── directory.html                # Scenario Directory (search, filter & sort 12 apps)
├── index.html                    # Home page & progress summary
├── reviews.html                  # My Reviews (saved snapshots & printable report)
└── workbench.html                # Permission Workbench (Allow/Deny, check & save)
```
