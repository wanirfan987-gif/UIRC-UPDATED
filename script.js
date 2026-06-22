let currentCase = 0;
let featuredIndex = 0;
let viewedEvidence = [];
let reputation = 100;
let risk = 10;
let score = 0;
let solvedCases = [];
let repaired = false;
let currentAuditor = "";
let hypothesisCompleted = false;
let variableAuditPassed = false;

const cases = [
  {
    title: "The Online Study Hours File",
    researcher: "Dr. Zamri",
    funding: "RM50,000",
    risk: "High",
    preview: "Continuous data may have been forced into artificial groups.",
    objective: "Dr. Zamri wants to find out if online study hours affect student exam scores.",
    variables: "Online study hours = continuous numerical data.<br>Final exam scores = continuous numerical data.",
    design: "The researcher split students into artificial groups: High Study Hours and Low Study Hours.",
    wrongEngine: "Independent Samples t-test",
    issue: "Artificial grouping of continuous numerical data",
    correctEngine: "Pearson Correlation",
    impact: "Artificially cutting continuous data into nominal groups causes critical loss of data variance. The linear relationship should be evaluated directly.",
    h0: "There is no significant relationship between online study hours and final exam scores.",
    h1: "There is a significant relationship between online study hours and final exam scores.",
    coach: "Both variables are numerical. Should the relationship be evaluated directly, or should they be forced into groups?",
    iv: "Online Study Hours",
    dv: "Final Exam Scores",
    hypothesisWord: "relationship",
    h0Tail: " between online study hours and final exam scores.",
    h1Tail: " between online study hours and final exam scores.",
  },
  {
    title: "The Online Learning Classes Case",
    researcher: "Dr. Siti",
    funding: "RM45,000",
    risk: "Medium",
    preview: "A correlation engine may have been used for two separate learning groups.",
    objective: "Dr. Siti wants to compare final exam scores between Face-to-Face classes and Online classes.",
    variables: "Class type = categorical with two independent groups.<br>Final exam scores = continuous numerical data.",
    design: "Two separate groups are compared: Face-to-Face students and Online students.",
    wrongEngine: "Pearson Correlation",
    issue: "Using correlation to compare two independent groups",
    correctEngine: "Independent Samples t-test",
    impact: "Pearson Correlation cannot evaluate mean differences between separate groups of students.",
    h0: "There is no significant difference in the mean exam scores between Face-to-Face classes and Online classes.",
    h1: "There is a significant difference in the mean exam scores between Face-to-Face classes and Online classes.",
    coach: "The proposal compares two separate groups. Does correlation measure group differences?",
    iv: "Class Type",
    dv: "Final Exam Scores",
    hypothesisWord: "difference",
    h0Tail: " in the mean exam scores between Face-to-Face classes and Online classes.",
    h1Tail: " in the mean exam scores between Face-to-Face classes and Online classes.",
  },
  {
    title: "The Three Teaching Methods Case",
    researcher: "Professor Bakar",
    funding: "RM60,000",
    risk: "High",
    preview: "Three separate t-tests may inflate the false positive risk.",
    objective: "Professor Bakar wants to compare average test scores across Method X, Method Y, and Method Z.",
    variables: "Teaching method = categorical with three groups.<br>Test score = continuous numerical data.",
    design: "The researcher plans three separate t-tests: X vs Y, Y vs Z, and X vs Z.",
    wrongEngine: "Multiple Independent Samples t-tests",
    issue: "Multiple pairwise t-tests for three group comparison",
    correctEngine: "One-Way ANOVA",
    impact: "Running multiple pairwise t-tests inflates Type I Error risk. Three or more group means should be compared using variance analysis.",
    h0: "There is no significant difference in the mean test scores across the three different teaching methods.",
    h1: "There is a significant difference in the mean test scores across at least one of the teaching methods.",
    coach: "How many groups are being compared? Can repeated t-tests increase the risk of false positives?",
    iv: "Teaching Method",
    dv: "Test Scores",
    hypothesisWord: "difference",
    h0Tail: " in the mean test scores across the three different teaching methods.",
    h1Tail: " in the mean test scores across at least one of the teaching methods.",
  },
  {
    title: "The Gender & Subject Preference Case",
    researcher: "Dr. Ramesh",
    funding: "RM40,000",
    risk: "Medium",
    preview: "Two categorical variables may have been analysed using ANOVA.",
    objective: "Dr. Ramesh records biological gender and favorite subject category among 200 students.",
    variables: "Gender = nominal categorical data.<br>Favorite subject = nominal categorical data.",
    design: "The researcher wants to find a mean difference between gender and subject choice.",
    wrongEngine: "One-Way ANOVA",
    issue: "Using ANOVA for two nominal categorical variables",
    correctEngine: "Chi-Square Test of Independence",
    impact: "ANOVA requires a continuous dependent variable. Means cannot be calculated from category labels such as Male, Female, Science, or Arts.",
    h0: "Favorite subject preference is independent of biological gender.",
    h1: "Favorite subject preference is significantly dependent on biological gender.",
    coach: "Can a mean value be calculated from category labels such as Male, Female, Science, or Arts?",
    iv: "Biological Gender",
    dv: "Favorite Subject Preference",
    hypothesisWord: "dependence",
    h0Tail: " between favorite subject preference and biological gender.",
    h1Tail: " between favorite subject preference and biological gender.",
  },
  {
    title: "The Pre-Test vs Post-Test Case",
    researcher: "Dr. Linda",
    funding: "RM55,000",
    risk: "Critical",
    preview: "The same students were tested twice but treated as independent groups.",
    objective: "Dr. Linda tests math scores of the same 50 students before and after using a new educational mobile app.",
    variables: "Pre-test score = continuous numerical data.<br>Post-test score = continuous numerical data.",
    design: "The exact same 50 students were tested on Day 1 and Day 30.",
    wrongEngine: "Independent Samples t-test",
    issue: "Using independent test for paired repeated measurements",
    correctEngine: "Paired-Samples t-test",
    impact: "The observations are statistically dependent because the same students are measured twice.",
    h0: "There is no significant difference between the pre-test and post-test math scores of the students.",
    h1: "There is a significant difference between the pre-test and post-test math scores of the students.",
    coach: "Are the observations independent, or are the same students measured across two points in time?",
    iv: "Educational Mobile App Intervention",
    dv: "Math Scores",
    hypothesisWord: "difference",
    h0Tail: " between the pre-test and post-test math scores of the students.",
    h1Tail: " between the pre-test and post-test math scores of the students.",
  }
];

function login() {
  const name = document.getElementById("loginName").value.trim();
  const email = document.getElementById("loginEmail").value.trim();
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (name === "" || email === "") {
    showPopup("Login Failed", "Please enter your name and email.", [
      { text: "Try Again", action: closePopup }
    ]);
    return;
  }

  if (!validEmail) {
    showPopup("Invalid Email", "Please enter a valid email address.", [
      { text: "Try Again", action: closePopup }
    ]);
    return;
  }

  currentAuditor = name;
  document.getElementById("auditorName").innerText = name;

  document.getElementById("loginPage").classList.remove("active");
  document.getElementById("mainSystem").classList.remove("hidden");

  showPage("homePage");
  updateUI();
}

function logout() {
  showPopup("Logout Confirmation", "Are you sure you want to logout from the UIRC system?", [
    { text: "Cancel", action: closePopup },
    { text: "Logout", action: confirmLogout }
  ]);
}

function confirmLogout() {
  closePopup();
  document.getElementById("mainSystem").classList.add("hidden");
  document.getElementById("loginPage").classList.add("active");
  document.getElementById("loginName").value = "";
  document.getElementById("loginEmail").value = "";
}

function showPage(id) {
  document.querySelectorAll(".page").forEach(page => page.classList.remove("active"));
  document.getElementById(id).classList.add("active");

  updateUI();

  if (id === "caseBoardPage") renderCaseBoard();
  if (id === "archivePage") renderArchive();
}

function updateSideCommandCenter() {
  const repFill = document.getElementById("repSideFill");
  const repStatus = document.getElementById("repSideStatus");
  const riskStatus = document.getElementById("riskSideStatus");
  const sideRank = document.getElementById("sideRank");

  if (repFill) {
    repFill.style.width = reputation + "%";

    if (reputation >= 75) {
      repFill.style.background = "#22c55e";
      repStatus.innerText = "🟢 Strong";
    } else if (reputation >= 45) {
      repFill.style.background = "#facc15";
      repStatus.innerText = "🟡 Moderate";
    } else {
      repFill.style.background = "#ef4444";
      repStatus.innerText = "🔴 Damaged";
    }
  }

  const dot1 = document.getElementById("riskDot1");
  const dot2 = document.getElementById("riskDot2");
  const dot3 = document.getElementById("riskDot3");

  if (dot1 && dot2 && dot3) {
    dot1.className = "risk-dot";
    dot2.className = "risk-dot";
    dot3.className = "risk-dot";

    if (risk <= 25) {
      dot1.classList.add("active");
      riskStatus.innerText = "🟢 Safe";
    } else if (risk <= 60) {
      dot1.classList.add("warning");
      dot2.classList.add("warning");
      riskStatus.innerText = "🟡 Warning";
    } else {
      dot1.classList.add("danger");
      dot2.classList.add("danger");
      dot3.classList.add("danger");
      riskStatus.innerText = "🔴 Critical";
    }
  }

  if (sideRank) {
    if (score >= 80) {
      sideRank.innerText = "Lead Auditor";
    } else if (score >= 60) {
      sideRank.innerText = "Senior Auditor";
    } else if (score >= 40) {
      sideRank.innerText = "Certified Auditor";
    } else {
      sideRank.innerText = "Rookie Auditor";
    }
  }
}

function updateUI() {
  const solvedText = `${solvedCases.length} / ${cases.length}`;

  updateText("repHome", reputation + "%");
  updateText("repSide", reputation + "%");

  updateText("riskHome", risk + "%");
  updateText("riskSide", risk + "%");

  updateText("scoreHome", score);
  updateText("scoreSide", score);

  updateText("solvedHome", solvedText);

  renderHomeCases();
  renderDropdown();
  updateFeaturedCase();

  updateSideCommandCenter();
  updateVisualMeters();
}

function updateText(id, value) {
  const element = document.getElementById(id);
  if (element) element.innerText = value;
}

function updateFeaturedCase() {

  const c = cases[featuredIndex];

  const featured = document.getElementById("featuredCase");

  let riskColor = "#ef4444";

  if (c.risk === "Medium") {
    riskColor = "#f59e0b";
  }

  if (c.risk === "High") {
    riskColor = "#dc2626";
  }

  featured.innerHTML = `

    <div class="risk-pill" style="background:${riskColor};">
      ${c.risk.toUpperCase()} RISK
    </div>

    <h1>${c.title}</h1>

    <p>${c.preview}</p>

    <p class="hover-note">
      Hover to inspect case briefing • Click to open
    </p>

    <div class="case-hover-info">
      <p><b>Researcher:</b> ${c.researcher}</p>
      <p><b>Funding:</b> ${c.funding}</p>
      <p><b>Issue:</b> ${c.issue}</p>
    </div>

  `;

}

function openFeaturedCase() {
  openCase(featuredIndex);
}

setInterval(() => {
  const featured = document.getElementById("featuredCase");

  if (!featured) return;

  featured.style.transform = "translateX(-40px)";
  featured.style.opacity = "0";

  setTimeout(() => {
    featuredIndex = (featuredIndex + 1) % cases.length;
    updateFeaturedCase();

    featured.style.transform = "translateX(40px)";

    setTimeout(() => {
      featured.style.transform = "translateX(0)";
      featured.style.opacity = "1";
    }, 50);

  }, 300);

}, 5000);

function renderHomeCases() {
  const container = document.getElementById("homeCaseCards");
  if (!container) return;

  container.innerHTML = "";

  cases.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "case-card";

    const locked = index > solvedCases.length;
    if (locked) card.classList.add("locked");

    card.innerHTML = `
      <h3>Case File #0${index + 1}</h3>
      <h4>${item.title}</h4>
      <p>${item.preview}</p>
      <p><b>Risk:</b> ${item.risk}</p>
      <p><b>Status:</b> ${solvedCases.includes(index) ? "Closed" : locked ? "Locked" : "Available"}</p>
    `;

    if (!locked) card.onclick = () => openCase(index);

    container.appendChild(card);
  });
}

function renderDropdown() {
  const menu = document.getElementById("caseDropdown");
  if (!menu) return;

  menu.innerHTML = "";

  cases.forEach((item, index) => {
    const locked = index > solvedCases.length;
    const div = document.createElement("div");
    div.className = "dropdown-item";

    div.innerHTML = `
      <b>${locked ? "🔒" : solvedCases.includes(index) ? "✅" : "🟢"} Case #0${index + 1}</b>
      <br>
      ${item.title}
    `;

    if (!locked) div.onclick = () => openCase(index);

    menu.appendChild(div);
  });
}

function renderCaseBoard() {
  const board = document.getElementById("caseBoard");
  board.innerHTML = "";

  cases.forEach((item, index) => {
    const locked = index > solvedCases.length;
    const card = document.createElement("div");
    card.className = "case-card";
    if (locked) card.classList.add("locked");

    card.innerHTML = `
      <h3>Case File #0${index + 1}</h3>
      <h2>${item.title}</h2>
      <p><b>Researcher:</b> ${item.researcher}</p>
      <p><b>Funding:</b> ${item.funding}</p>
      <p><b>Risk:</b> ${item.risk}</p>
      <p>${item.preview}</p>
      <p><b>Status:</b> ${solvedCases.includes(index) ? "Case Closed" : locked ? "Locked" : "Awaiting Investigation"}</p>
    `;

    if (!locked) card.onclick = () => openCase(index);

    board.appendChild(card);
  });
}

//
function openCase(index) {
  if (index > solvedCases.length) {
    showPopup("Case Locked", "Complete the previous case first.", [
      { text: "Close", action: closePopup }
    ]);
    return;
  }
  currentCase = index;
  viewedEvidence = [];
  repaired = false;
  variableAuditPassed = false;
  hypothesisCompleted = false;
  const c = cases[index];

  updateText("breadcrumbCase", c.title);
  updateText("caseTitle", `Case File #0${index + 1}: ${c.title}`);
  updateText("caseResearcher", c.researcher);
  updateText("caseFunding", c.funding);
  updateText("caseRisk", c.risk + " Risk");
  updateText("evidenceCount", "0");

  document.getElementById("toFindingBtn").disabled = true;

  updateText("coachText", "Auditor, inspect all evidence cards before making a compliance decision.");
  showPage("investigationPage");
  loadVariableAudit();
  
}

function loadVariableAudit() {
  const c = cases[currentCase];

  const ivSelect = document.getElementById("ivSelect");
  const dvSelect = document.getElementById("dvSelect");

  if (!ivSelect || !dvSelect) return;

  ivSelect.innerHTML = `
    <option value="">Select IV</option>
    <option value="${c.iv}">${c.iv}</option>
    <option value="${c.dv}">${c.dv}</option>
  `;

  dvSelect.innerHTML = `
    <option value="">Select DV</option>
    <option value="${c.iv}">${c.iv}</option>
    <option value="${c.dv}">${c.dv}</option>
  `;
}


function checkVariables(){

  const c = cases[currentCase];

  const iv =
    document.getElementById("ivSelect").value;

  const dv =
    document.getElementById("dvSelect").value;

  if(
    iv === c.iv &&
    dv === c.dv
  ){

    variableAuditPassed = true;

    showPopup(
      "✓ Variables Verified",
      `
      Independent Variable and
      Dependent Variable correctly identified.
      `,
      [
        {
          text:"Continue",
          action:closePopup
        }
      ]
    );

  }else{

    showPopup(
      "⚠ Variable Audit Failed",
      `
      Re-examine the proposal
      and identify the correct
      IV and DV.
      `,
      [
        {
          text:"Try Again",
          action:closePopup
        }
      ]
    );

  }

}

function forceWrongSubmission() {
  reputation = Math.max(0, reputation - 70);
  risk = Math.min(100, risk + 70);

  updateUI();

  showPopup(
    "🚨 MOHE Audit Failure",
    `
    Incorrect audit file was submitted.<br><br>
    <b>University Reputation:</b> Critical Damage<br>
    <b>MOHE Risk:</b> Critical Level<br><br>
    The auditor ignored the warning and submitted the wrong audit file.
    `,
    [
      { text: "Return to Case Board", action: () => { closePopup(); showPage("caseBoardPage"); } }
    ]
  );
}

function openEvidence(type) {
  const c = cases[currentCase];

  if (!viewedEvidence.includes(type)) {
    viewedEvidence.push(type);
  }

  let title = "";
  let message = "";

  if (type === "objective") {
    title = "Research Objective";
    message = c.objective;
  }

  if (type === "variables") {
    title = "Variable Report";
    message = c.variables;
  }

  if (type === "design") {
    title = "Research Design";
    message = c.design;
  }

  if (type === "engine") {
    title = "Current Statistical Engine";
    message = `The researcher proposed: <b>${c.wrongEngine}</b>`;
  }

  updateText("evidenceCount", viewedEvidence.length);

  if (viewedEvidence.length === 4) {
    document.getElementById("toFindingBtn").disabled = false;
  }

  showPopup(title, message, [
    { text: "Close Evidence", action: closePopup }
  ]);
}

function showFinding() {
  const options = [
    "Artificial grouping of continuous numerical data",
    "Using correlation to compare two independent groups",
    "Multiple pairwise t-tests for three group comparison",
    "Using ANOVA for two nominal categorical variables",
    "Using independent test for paired repeated measurements"
  ];

  const box = document.getElementById("findingOptions");
  box.innerHTML = "";

  options.forEach(option => {
    const btn = document.createElement("button");
    btn.innerText = option;
    btn.onclick = () => checkFinding(option);
    box.appendChild(btn);
  });

  showPage("findingPage");
}

function checkFinding(choice) {
  const c = cases[currentCase];

  if (choice === c.issue) {
    showPopup(
      "✓ Finding Confirmed",
      `Correct investigation finding:<br><br><b>${c.issue}</b>`,
      [
        { text: "Proceed to Repair Lab", action: goRepair }
      ]
    );

  } else {
    updateText("coachText", c.coach);

    showPopup(
      "⚠ Compliance Warning",
      `
      The selected finding does not fully match the evidence.<br><br>
      <b>Chief Compliance Officer:</b><br>
      ${c.coach}
      `,
      [
        { text: "Review Evidence", action: () => { closePopup(); showPage("investigationPage"); } },
        { text: "Proceed Anyway", action: forceWrongSubmission }
      ]
    );
  }
}

function goRepair() {
  closePopup();

  const c = cases[currentCase];
  updateText("wrongEngine", c.wrongEngine);

  const engines = [
    "Pearson Correlation",
    "Independent Samples t-test",
    "One-Way ANOVA",
    "Chi-Square Test of Independence",
    "Paired-Samples t-test"
  ];

  const box = document.getElementById("engineOptions");
  box.innerHTML = "";

  engines.forEach(engine => {
    const btn = document.createElement("button");
    btn.innerText = engine;
    btn.onclick = () => checkEngine(engine);
    box.appendChild(btn);
  });

  showPage("repairPage");
}

function checkEngine(engine) {
  const c = cases[currentCase];

  if(!variableAuditPassed){

  showPopup(
    "Variable Audit Required",
    `
    You must identify the
    Independent Variable (IV)
    and Dependent Variable (DV)
    before repairing the
    statistical engine.
    `,
    [
      {
        text:"Continue",
        action:closePopup
      }
    ]
  );

  return;
}

  if (engine === c.correctEngine) {
    repaired = true;

    showPopup("✓ Compatibility Verified", `The proposal has been repaired using:<br><br><b>${engine}</b>`, [
      { text: "Generate Report", action: generateReport }
    ]);
  } else {
    updateText("coachText", c.coach);

    showPopup(
  "⚠ Compliance Warning",
  `
  This statistical engine does not match the evidence.<br><br>
  <b>Chief Compliance Officer:</b><br>
  ${c.coach}<br><br>
  You may review the engine, or proceed anyway and risk MOHE audit failure.
  `,
  [
    { text: "Review Engine", action: closePopup },
    { text: "Proceed Anyway", action: forceWrongSubmission }
  ]
);
  }
}

function generateReport() {
  closePopup();

  const c = cases[currentCase];

  updateText("reportFinding", c.issue);
  updateText("reportImpact", c.impact);
  updateText("reportEngine", c.correctEngine);

  document.getElementById("hypothesisBox").classList.add("hidden");

  showPage("reportPage");
}

function startHypothesisGame() {
  const c = cases[currentCase];

  document.getElementById("hypothesisBox").classList.remove("hidden");

  document.getElementById("h0Tail").innerText = c.h0Tail;
  document.getElementById("h1Tail").innerText = c.h1Tail;

  document.getElementById("h0Blank").value = "";
  document.getElementById("h1Blank").value = "";

  showFeedbackPopup(
    "Hypothesis Builder Activated",
    "Complete the missing hypothesis wording before submitting the compliance file.",
    "info"
  );
}

function checkHypothesisGame() {
  const c = cases[currentCase];

  const h0Answer = document.getElementById("h0Blank").value;
  const h1Answer = document.getElementById("h1Blank").value;

  if (
  h0Answer === c.hypothesisWord &&
  h1Answer === c.hypothesisWord
) {

  hypothesisCompleted = true;

  document
.getElementById(
"submitRecommendationBtn"
)
.disabled = false;

  showPopup(
    "✓ Hypothesis Verified",
    `
    H0 and H1 have been constructed correctly.

    <br><br>

    Compliance Report is now unlocked.
    `,
    [
      {
        text: "Continue",
        action: closePopup
      }
    ]
  );

  } else {
    showFeedbackPopup(
      "⚠ Hypothesis Review Needed",
      "Check whether this study is testing a relationship, a difference, or dependence between categories.",
      "warning"
    );
  }
}

function showFeedbackPopup(title, message, type) {
  let icon = "ℹ️";
  let color = "#1877f2";

  if (type === "success") {
    icon = "✅";
    color = "#16a34a";
  }

  if (type === "warning") {
    icon = "⚠️";
    color = "#f59e0b";
  }

  if (type === "danger") {
    icon = "🚨";
    color = "#dc2626";
  }

  showPopup(
    `${icon} ${title}`,
    `
    <div style="
      border-left: 6px solid ${color};
      background: #f8fafc;
      padding: 14px;
      border-radius: 12px;
      line-height: 1.6;
    ">
      ${message}
    </div>
    `,
    [
      { text: "Continue", action: closePopup }
    ]
  );
}

function prepareSubmission() {

  if (!hypothesisCompleted) {

    showPopup(
      "🚨 Submission Blocked",
      `
      Compliance Report cannot be submitted yet.

      <br><br>

      You must complete the H0/H1 Builder first.
      `,
      [
        {
          text: "Build Hypothesis",
          action: closePopup
        }
      ]
    );

    return;
  }

  const c = cases[currentCase];

  updateText(
    "submitResearcher",
    c.researcher
  );

  updateText(
    "submitCase",
    c.title
  );

  updateText(
    "submitEngine",
    c.correctEngine
  );

  showPage("submissionPage");

}

function confirmSubmission() {
  const c = cases[currentCase];

  showPopup("Compliance Submission Review", `
    <b>Researcher:</b> ${c.researcher}<br>
    <b>Case:</b> ${c.title}<br>
    <b>Correct Engine:</b> ${c.correctEngine}<br><br>
    Submit this file to the UIRC database?
  `, [
    { text: "Cancel", action: closePopup },
    { text: "Submit File", action: submitFile }
  ]);
}

function submitFile() {
  showPopup(
    "Transmitting Compliance File...",
    `
    <div class="submit-progress">
      <p>Encrypting methodological report...</p>
      <div class="fake-progress">
        <div class="fake-progress-fill"></div>
      </div>
      <p class="small-text">Destination: UIRC Compliance Database</p>
    </div>
    `,
    [
      { text: "Complete Submission", action: completeSubmission }
    ]
  );
}

function completeSubmission() {

  closePopup();

  if (!solvedCases.includes(currentCase)) {

    solvedCases.push(currentCase);

    score += 20;

    reputation = Math.min(100, reputation + 3);

    risk = Math.max(0, risk - 5);

  }

  updateUI();
  renderArchive();
  renderCaseBoard();
  showPopup(
    "✓ File Successfully Submitted",
    `
    <b>${cases[currentCase].title}</b>
    <br><br>
    Compliance file successfully submitted.
    <br><br>
    Compliance Score: +20
    <br>
    MOHE Risk: -5%
    `,
    [
      {
        text: "Return to Case Board",
        action: nextCase
      }
    ]
  );

}

function nextCase() {
  closePopup();

  if (solvedCases.length >= cases.length) {
    showFinalReport();
  } else {
    showPage("caseBoardPage");
  }
}

function renderArchive() {
  const archive = document.getElementById("archiveList");

  document.getElementById("archiveSolved").innerText = solvedCases.length;
  document.getElementById("archiveScore").innerText = score;
  document.getElementById("archiveRep").innerText = reputation + "%";

  archive.innerHTML = "";

  if (solvedCases.length === 0) {
    archive.innerHTML = `<div class="card"><p>No completed cases yet.</p></div>`;
    return;
  }

  solvedCases.forEach(index => {
    const c = cases[index];
    const card = document.createElement("div");
    card.className = "case-card";

    card.innerHTML = `
<div class="archive-header">

  <div class="archive-badge">
    ✓ CASE CLOSED
  </div>

  <h2>${c.title}</h2>

</div>

<div class="archive-content">

  <p>
    <b>Researcher:</b>
    ${c.researcher}
  </p>

  <p>
    <b>Methodological Issue:</b>
    ${c.issue}
  </p>

  <p>
    <b>Correct Statistical Engine:</b>
    ${c.correctEngine}
  </p>

  <p>
    <b>Compliance Action:</b>
    Return for Methodological Revision
  </p>

</div>

<button onclick="viewArchivedCase(${index})">
View Investigation Summary
</button>
`;

    archive.appendChild(card);
  });
}

function viewArchivedCase(index){

  const c = cases[index];

  showPopup(
    "Investigation Summary",
    `
    <b>Case:</b> ${c.title}
    <br><br>

    <b>Finding:</b>
    ${c.issue}

    <br><br>

    <b>Impact:</b>
    ${c.impact}

    <br><br>

    <b>Correct Engine:</b>
    ${c.correctEngine}

    <br><br>

    <b>H0:</b>
    ${c.h0}

    <br><br>

    <b>H1:</b>
    ${c.h1}
    `,
    [
      {
        text:"Close",
        action:closePopup
      }
    ]
  );

}

function showFinalReport() {
  updateText("finalSolved", `${solvedCases.length} / ${cases.length}`);
  updateText("finalRep", reputation + "%");
  updateText("finalRisk", risk + "%");
  updateText("finalScore", score);

  let rank = "Junior Compliance Auditor";

  if (score >= 100 && reputation >= 90) {
    rank = "A+ Elite Compliance Auditor";
  } else if (score >= 80) {
    rank = "Senior Compliance Auditor";
  }

  updateText("rankText", "Rank: " + rank);

  showPage("finalPage");
}

function restartGame() {
  currentCase = 0;
  featuredIndex = 0;
  viewedEvidence = [];
  reputation = 100;
  risk = 10;
  score = 0;
  solvedCases = [];
  repaired = false;

  updateUI();

  showPage("homePage");
}

function updateVisualMeters() {
  const repFill = document.getElementById("repFill");
  const repStatus = document.getElementById("repStatus");
  const riskNeedle = document.getElementById("riskNeedle");
  const riskStatus = document.getElementById("riskStatus");

  if (repFill) {
    repFill.style.width = reputation + "%";

    if (reputation >= 75) {
      repFill.style.background = "#22c55e";
      repStatus.innerText = "🟢 Strong";
    } else if (reputation >= 45) {
      repFill.style.background = "#facc15";
      repStatus.innerText = "🟡 Moderate";
    } else {
      repFill.style.background = "#ef4444";
      repStatus.innerText = "🔴 Damaged";
    }
  }

  if (riskNeedle) {
    const angle = -90 + (risk * 1.8);
    riskNeedle.style.transform = `translateX(-50%) rotate(${angle}deg)`;

    if (risk <= 25) {
      riskStatus.innerText = "🟢 Safe";
    } else if (risk <= 60) {
      riskStatus.innerText = "🟡 Warning";
    } else {
      riskStatus.innerText = "🔴 Critical";
    }
  }
}

function showPopup(title, message, buttons) {
  document.getElementById("popupTitle").innerHTML = title;
  document.getElementById("popupMessage").innerHTML = message;

  const buttonBox = document.getElementById("popupButtons");
  buttonBox.innerHTML = "";

  buttons.forEach(btn => {
    const button = document.createElement("button");
    button.innerText = btn.text;
    button.onclick = btn.action;
    buttonBox.appendChild(button);
  });

  document.getElementById("popupOverlay").classList.remove("hidden");
}

function closePopup() {
  document.getElementById("popupOverlay").classList.add("hidden");
}

document.addEventListener("DOMContentLoaded", () => {
  updateUI();
  renderCaseBoard();
});