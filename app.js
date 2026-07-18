const STORAGE_KEY = "drive-mark-tests-v1";
const DRAFT_KEY = "drive-mark-draft-v1";

const quickMarks = [
  ["eyesight", "Eyesight test"],
  ["as", "AS"],
  ["ns1", "NS"],
  ["ns2", "NS"],
  ["hsds", "HS / DS"],
  ["reverseRight", "Reverse / Right"],
  ["reverseRoad", "Reverse park road"],
  ["reverseCarPark", "Reverse park car park"],
  ["forwardPark", "Forward park"],
  ["showTellBox", "Show me / Tell me"],
  ["controlledStopBox", "Controlled stop"],
  ["eta", "ETA"],
  ["etaPhysical", "Physical"],
  ["etaVerbal", "Verbal"],
  ["eco", "ECO"],
  ["ecoControl", "Control"],
  ["ecoPlanning", "Planning"]
];

const sectionData = [
  ["Manoeuvres", ["Control", "Observation"]],
  ["Show me / Tell me", ["Show me / Tell me"]],
  ["Controlled stop", ["Controlled stop"]],
  ["Control", ["Accelerator", "Clutch", "Gears", "Footbrake", "Parking brake", "Steering", "Precautions", "Ancillary controls"]],
  ["Move off", ["Safety", "Control"]],
  ["Use of mirrors", ["Signalling", "Change direction", "Change speed"]],
  ["Signals", ["Necessary", "Correctly", "Timed"]],
  ["Junctions", ["Approach speed", "Observation", "Turning right", "Turning left", "Cutting corners"]],
  ["Judgement", ["Overtaking", "Meeting", "Crossing"]],
  ["Positioning", ["Normal driving", "Lane discipline", "Pedestrian crossings", "Position / normal stop", "Awareness planning", "Clearance", "Following distance", "Use of speed"]],
  ["Progress", ["Appropriate speed", "Undue hesitation"]],
  ["Response to signs / signals", ["Traffic signs", "Road markings", "Traffic lights", "Traffic controllers", "Other road users"]]
];

let state = createBlankState();
let history = [];
let deferredInstallPrompt = null;

const els = {
  candidateName: document.querySelector("#candidateName"),
  testDate: document.querySelector("#testDate"),
  quickMarks: document.querySelector("#quickMarks"),
  sections: document.querySelector("#sections"),
  savedList: document.querySelector("#savedList"),
  savedCount: document.querySelector("#savedCount"),
  drivingFaultsTotal: document.querySelector("#drivingFaultsTotal"),
  seriousTotal: document.querySelector("#seriousTotal"),
  dangerousTotal: document.querySelector("#dangerousTotal"),
  undoButton: document.querySelector("#undoButton"),
  saveButton: document.querySelector("#saveButton"),
  newButton: document.querySelector("#newButton"),
  clearSavedButton: document.querySelector("#clearSavedButton"),
  installButton: document.querySelector("#installButton")
};

function createBlankState() {
  const now = new Date();
  const rows = {};
  sectionData.forEach(([section, items]) => {
    items.forEach((item) => {
      rows[rowKey(section, item)] = { faults: 0, serious: 0, dangerous: 0 };
    });
  });

  return {
    id: null,
    candidateName: "",
    testDate: toDateTimeLocal(now),
    result: "none",
    quick: Object.fromEntries(quickMarks.map(([key]) => [key, 0])),
    rows
  };
}

function rowKey(section, item) {
  return `${section}::${item}`;
}

function toDateTimeLocal(date) {
  const offset = date.getTimezoneOffset();
  const local = new Date(date.getTime() - offset * 60 * 1000);
  return local.toISOString().slice(0, 16);
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function getSavedTests() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function setSavedTests(tests) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tests));
}

function saveDraft() {
  localStorage.setItem(DRAFT_KEY, JSON.stringify(state));
}

function loadDraft() {
  try {
    const draft = JSON.parse(localStorage.getItem(DRAFT_KEY));
    if (draft && draft.rows && draft.quick) {
      state = { ...createBlankState(), ...draft };
    }
  } catch {
    state = createBlankState();
  }
}

function pushHistory() {
  history.push(clone(state));
  if (history.length > 50) history.shift();
  els.undoButton.disabled = history.length === 0;
}

function mutate(callback) {
  pushHistory();
  callback();
  render();
  saveDraft();
}

function countTotals() {
  const rowValues = Object.values(state.rows);
  return {
    faults: rowValues.reduce((total, row) => total + row.faults, 0),
    serious: rowValues.reduce((total, row) => total + row.serious, 0),
    dangerous: rowValues.reduce((total, row) => total + row.dangerous, 0)
  };
}

function sectionFaultCount(section) {
  return sectionData
    .find(([title]) => title === section)[1]
    .reduce((total, item) => {
      const row = state.rows[rowKey(section, item)];
      return total + row.faults + row.serious + row.dangerous;
    }, 0);
}

function renderQuickMarks() {
  els.quickMarks.innerHTML = "";
  quickMarks.forEach(([key, label]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `quick-mark${state.quick[key] > 0 ? " is-on" : ""}`;
    button.dataset.key = key;
    button.innerHTML = `<span class="quick-label">${label}</span><span>${state.quick[key]}</span>`;
    button.addEventListener("click", () => {
      mutate(() => {
        state.quick[key] += 1;
      });
    });
    els.quickMarks.append(button);
  });
}

function renderSections() {
  const sectionTemplate = document.querySelector("#sectionTemplate");
  const rowTemplate = document.querySelector("#skillRowTemplate");
  els.sections.innerHTML = "";

  sectionData.forEach(([section, items]) => {
    const sectionNode = sectionTemplate.content.firstElementChild.cloneNode(true);
    sectionNode.querySelector(".section-title").textContent = section;
    sectionNode.querySelector(".section-count").textContent = sectionFaultCount(section);
    const body = sectionNode.querySelector(".section-body");

    items.forEach((item) => {
      const key = rowKey(section, item);
      const row = state.rows[key];
      const rowNode = rowTemplate.content.firstElementChild.cloneNode(true);
      const faultCount = rowNode.querySelector(".fault-count");
      const seriousButton = rowNode.querySelector(".serious");
      const dangerousButton = rowNode.querySelector(".dangerous");

      faultCount.textContent = row.faults;
      faultCount.classList.toggle("has-value", row.faults > 0);
      rowNode.querySelector(".fault-label").textContent = item;
      seriousButton.querySelector("span").textContent = row.serious;
      dangerousButton.querySelector("span").textContent = row.dangerous;
      seriousButton.classList.toggle("has-value", row.serious > 0);
      dangerousButton.classList.toggle("has-value", row.dangerous > 0);

      rowNode.querySelector(".fault-button").addEventListener("click", () => {
        mutate(() => {
          state.rows[key].faults += 1;
        });
      });
      seriousButton.addEventListener("click", () => {
        mutate(() => {
          state.rows[key].serious += 1;
        });
      });
      dangerousButton.addEventListener("click", () => {
        mutate(() => {
          state.rows[key].dangerous += 1;
        });
      });
      body.append(rowNode);
    });

    els.sections.append(sectionNode);
  });
}

function renderResult() {
  document.querySelectorAll(".result-button").forEach((button) => {
    const result = button.dataset.result;
    button.classList.toggle("is-active", state.result === result);
    button.querySelector("span").textContent = state.result === result ? 1 : 0;
  });
}

function renderSavedList() {
  const tests = getSavedTests();
  els.savedCount.textContent = tests.length;
  els.savedList.innerHTML = "";

  if (!tests.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No saved tests yet";
    els.savedList.append(empty);
    return;
  }

  tests.forEach((test) => {
    const totals = totalsForTest(test);
    const card = document.createElement("article");
    card.className = "saved-card";
    card.innerHTML = `
      <h3>${escapeHtml(test.candidateName || "Unnamed candidate")}</h3>
      <div class="saved-meta">
        <span>${formatDate(test.testDate)}</span>
        <span>${test.result.toUpperCase()}</span>
        <span>${totals.faults} faults</span>
        <span>${totals.serious} S</span>
        <span>${totals.dangerous} D</span>
      </div>
      <div class="saved-actions">
        <button class="ghost-button compact" type="button" data-action="load">Open</button>
        <button class="ghost-button compact" type="button" data-action="delete">Delete</button>
      </div>
    `;
    card.querySelector('[data-action="load"]').addEventListener("click", () => {
      state = { ...createBlankState(), ...clone(test) };
      history = [];
      showView("testView");
      render();
      saveDraft();
      toast("Test opened");
    });
    card.querySelector('[data-action="delete"]').addEventListener("click", () => {
      setSavedTests(getSavedTests().filter((item) => item.id !== test.id));
      renderSavedList();
      toast("Saved test deleted");
    });
    els.savedList.append(card);
  });
}

function totalsForTest(test) {
  return Object.values(test.rows).reduce(
    (totals, row) => {
      totals.faults += row.faults;
      totals.serious += row.serious;
      totals.dangerous += row.dangerous;
      return totals;
    },
    { faults: 0, serious: 0, dangerous: 0 }
  );
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
  });
}

function formatDate(value) {
  if (!value) return "No date";
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
}

function render() {
  const totals = countTotals();
  els.candidateName.value = state.candidateName;
  els.testDate.value = state.testDate;
  els.drivingFaultsTotal.textContent = totals.faults;
  els.seriousTotal.textContent = totals.serious;
  els.dangerousTotal.textContent = totals.dangerous;
  els.undoButton.disabled = history.length === 0;
  renderResult();
  renderQuickMarks();
  renderSections();
  renderSavedList();
}

function showView(viewId) {
  document.querySelectorAll(".view").forEach((view) => {
    view.classList.toggle("is-active", view.id === viewId);
  });
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.view === viewId);
  });
}

function saveCurrentTest() {
  const tests = getSavedTests();
  const now = new Date().toISOString();
  const next = {
    ...clone(state),
    id: state.id || crypto.randomUUID(),
    savedAt: now
  };
  const existingIndex = tests.findIndex((test) => test.id === next.id);
  if (existingIndex >= 0) {
    tests[existingIndex] = next;
  } else {
    tests.unshift(next);
  }
  state.id = next.id;
  setSavedTests(tests);
  renderSavedList();
  toast("Test saved");
}

function toast(message) {
  document.querySelector(".toast")?.remove();
  const node = document.createElement("div");
  node.className = "toast";
  node.textContent = message;
  document.body.append(node);
  window.setTimeout(() => node.remove(), 1800);
}

function bindEvents() {
  els.candidateName.addEventListener("input", () => {
    state.candidateName = els.candidateName.value;
    saveDraft();
  });

  els.testDate.addEventListener("input", () => {
    state.testDate = els.testDate.value;
    saveDraft();
  });

  document.querySelectorAll(".tab").forEach((button) => {
    button.addEventListener("click", () => showView(button.dataset.view));
  });

  document.querySelectorAll(".result-button").forEach((button) => {
    button.addEventListener("click", () => {
      mutate(() => {
        state.result = button.dataset.result;
      });
    });
  });

  els.undoButton.addEventListener("click", () => {
    const previous = history.pop();
    if (!previous) return;
    state = previous;
    render();
    saveDraft();
  });

  els.newButton.addEventListener("click", () => {
    if (!confirm("Start a new blank test?")) return;
    state = createBlankState();
    history = [];
    render();
    saveDraft();
  });

  els.saveButton.addEventListener("click", saveCurrentTest);

  els.clearSavedButton.addEventListener("click", () => {
    if (!confirm("Delete all saved tests?")) return;
    setSavedTests([]);
    renderSavedList();
    toast("Saved tests cleared");
  });

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    els.installButton.hidden = false;
  });

  els.installButton.addEventListener("click", async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    els.installButton.hidden = true;
  });
}

async function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  try {
    await navigator.serviceWorker.register("sw.js");
  } catch {
    console.info("Service worker registration skipped.");
  }
}

loadDraft();
bindEvents();
render();
registerServiceWorker();
