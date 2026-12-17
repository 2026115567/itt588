// Key name used to save app data in localStorage
const STORAGE_KEY = "itt588.privacy.v1";

// 1. Load the 12 scenarios from the JSON file
async function loadCatalogue() {
  let response = await fetch("data/scenarios.json");
  if (!response.ok) {
    throw new Error("Cannot load data/scenarios.json");
  }
  return await response.json();
}

// 2. Safely read saved theme, drafts, and reviews from localStorage
function loadState(catalogue) {
  let defaultState = { theme: "light", drafts: {}, reviews: {} };
  let validIds = [];
  for (let i = 0; i < catalogue.scenarios.length; i++) {
    validIds.push(catalogue.scenarios[i].id);
  }
  let validPerms = ["location", "camera", "microphone", "notifications"];

  try {
    let raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;

    let saved = JSON.parse(raw);
    let cleanTheme = "light";
    if (saved.theme === "high-contrast") {
      cleanTheme = "high-contrast";
    }

    let clean = {
      theme: cleanTheme,
      drafts: {},
      reviews: {}
    };

    // Check drafts: only keep valid scenario IDs and Allow/Deny/null values
    if (saved.drafts) {
      for (let id in saved.drafts) {
        if (validIds.includes(id) && saved.drafts[id] && saved.drafts[id].choices) {
          let cleanChoices = {};
          for (let i = 0; i < validPerms.length; i++) {
            let p = validPerms[i];
            let val = saved.drafts[id].choices[p];
            if (val === "Allow" || val === "Deny") {
              cleanChoices[p] = val;
            } else {
              cleanChoices[p] = null;
            }
          }

          let isChecked = false;
          if (saved.drafts[id].checked) {
            isChecked = true;
          }

          clean.drafts[id] = {
            choices: cleanChoices,
            checked: isChecked
          };
        }
      }
    }

    // Check saved reviews: only keep valid IDs with all 4 choices set to Allow or Deny
    if (saved.reviews) {
      for (let id in saved.reviews) {
        if (validIds.includes(id) && saved.reviews[id] && saved.reviews[id].choices) {
          let allValid = true;
          let cleanChoices = {};
          for (let i = 0; i < validPerms.length; i++) {
            let p = validPerms[i];
            let val = saved.reviews[id].choices[p];
            if (val === "Allow" || val === "Deny") {
              cleanChoices[p] = val;
            } else {
              allValid = false;
            }
          }
          if (allValid) {
            clean.reviews[id] = {
              scenarioId: id,
              choices: cleanChoices,
              savedAt: saved.reviews[id].savedAt || "-"
            };
          }
        }
      }
    }

    return clean;
  } catch (err) {
    // If localStorage is broken or blocked, start fresh so the app does not crash
    alert("Notice: Saved browser data was invalid or blocked. Starting fresh for this session.");
    return defaultState;
  }
}

// 3. Save the current state to localStorage
function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    alert("Storage is blocked by your browser. Changes will not survive a reload.");
  }
}

// 4. Reset Demo (deletes only this app's data from localStorage)
function resetDemo() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {}
}

// 5. Switch between Light and High-Contrast themes
function initTheme(state) {
  if (state.theme === "high-contrast") {
    document.body.classList.add("high-contrast");
  } else {
    document.body.classList.remove("high-contrast");
  }

  let btn = document.getElementById("themeBtn");
  if (btn) {
    if (state.theme === "high-contrast") {
      btn.innerHTML = "Theme: High Contrast";
    } else {
      btn.innerHTML = "Theme: Light";
    }

    btn.onclick = function () {
      if (state.theme === "light") {
        state.theme = "high-contrast";
      } else {
        state.theme = "light";
      }
      saveState(state);
      initTheme(state);
    };
  }
}

// 6. Calculate Agreement (0-4), Exposure (0-10), and feature availability
function evaluateChoices(scenario, choices) {
  let weights = { location: 3, camera: 3, microphone: 3, notifications: 1 };
  let agreement = 0;
  let exposure = 0;
  let missing = [];

  // Loop through all 4 permissions
  for (let i = 0; i < scenario.requests.length; i++) {
    let req = scenario.requests[i];
    let userPick = choices[req.permissionId];

    if (userPick !== "Allow" && userPick !== "Deny") {
      missing.push(req.permissionId);
    }
    if (userPick === req.recommendedChoice) {
      agreement = agreement + 1;
    }
    if (userPick === "Allow") {
      exposure = exposure + weights[req.permissionId];
    }
  }

  // Check each feature (it becomes Unavailable if any required permission is denied)
  let featureStatus = [];
  for (let j = 0; j < scenario.features.length; j++) {
    let feat = scenario.features[j];
    let available = true;
    for (let k = 0; k < feat.requiredPermissionIds.length; k++) {
      let reqPerm = feat.requiredPermissionIds[k];
      if (choices[reqPerm] !== "Allow") {
        available = false;
      }
    }
    featureStatus.push({ label: feat.label, available: available });
  }

  return {
    isComplete: missing.length === 0,
    missing: missing,
    agreement: agreement,
    exposure: exposure,
    features: featureStatus
  };
}