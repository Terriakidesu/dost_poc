const batches = [
  {
    id: "B-104",
    product: "Bread Mix 500g",
    date: "Apr 04",
    classification: "Confirmed Affected",
    reason: "FL-025 recorded in batch",
    action: "Hold",
    ingredients: "Complete",
    distribution: "Complete",
    link: "#/evidence/B-104",
  },
  {
    id: "B-105",
    product: "Cookie Mix 400g",
    date: "Apr 05",
    classification: "Confirmed Affected",
    reason: "FL-025 recorded in batch",
    action: "Hold",
    ingredients: "Complete",
    distribution: "Complete",
  },
  {
    id: "B-106",
    product: "Bread Mix 500g",
    date: "Apr 05",
    classification: "Confirmed Affected",
    reason: "FL-025 recorded in batch",
    action: "Hold",
    ingredients: "Complete",
    distribution: "Complete",
  },
  {
    id: "B-107",
    product: "Bread Mix 500g",
    date: "Apr 06",
    classification: "Potentially Affected",
    reason: "Ingredient lot record missing",
    action: "Verify",
    ingredients: "Incomplete",
    distribution: "Complete",
    link: "#/evidence/B-107",
  },
  {
    id: "B-114",
    product: "Cookie Mix 400g",
    date: "Apr 10",
    classification: "Potentially Affected",
    reason: "Production record incomplete",
    action: "Review",
    ingredients: "Incomplete",
    distribution: "Missing",
  },
  {
    id: "B-112",
    product: "Pancake Mix 250g",
    date: "Apr 09",
    classification: "Not Matched",
    reason: "Different ingredient lot documented",
    action: "No match",
    ingredients: "Complete",
    distribution: "Complete",
    link: "#/evidence/B-112",
  },
  {
    id: "B-101",
    product: "Cookie Mix 400g",
    date: "Apr 02",
    classification: "Not Matched",
    reason: "No FL-025 connection documented",
    action: "No match",
    ingredients: "Complete",
    distribution: "Complete",
  },
  {
    id: "B-108",
    product: "Bread Mix 500g",
    date: "Apr 07",
    classification: "Not Matched",
    reason: "Different ingredient lot documented",
    action: "No match",
    ingredients: "Complete",
    distribution: "Complete",
  },
  {
    id: "B-109",
    product: "Pancake Mix 250g",
    date: "Apr 08",
    classification: "Not Matched",
    reason: "No FL-025 connection documented",
    action: "No match",
    ingredients: "Complete",
    distribution: "Complete",
  },
  {
    id: "B-110",
    product: "Cookie Mix 400g",
    date: "Apr 08",
    classification: "Not Matched",
    reason: "Different ingredient lot documented",
    action: "No match",
    ingredients: "Complete",
    distribution: "Complete",
  },
];

const workItems = [
  { id: "B-104", classification: "Confirmed Affected", action: "Hold", reason: "Direct FL-025 connection" },
  { id: "B-105", classification: "Confirmed Affected", action: "Hold", reason: "Direct FL-025 connection" },
  { id: "B-106", classification: "Confirmed Affected", action: "Hold", reason: "Direct FL-025 connection" },
  { id: "B-107", classification: "Potentially Affected", action: "Verify", reason: "Ingredient lot missing" },
  { id: "B-114", classification: "Potentially Affected", action: "Review", reason: "Production record incomplete" },
];

const navItems = [
  { path: "/dashboard", label: "Dashboard", icon: "grid" },
  { path: "/records", label: "Traceability records", icon: "link" },
  { path: "/assessment/results", label: "Recall assessments", icon: "clipboard" },
  { path: "/worklist", label: "Containment worklist", icon: "checklist" },
];

const iconPaths = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.07 0l3-3A5 5 0 0 0 13 2.93l-1.72 1.72"/><path d="M14 11a5 5 0 0 0-7.07 0l-3 3A5 5 0 0 0 11 21.07l1.72-1.72"/>',
  clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5h6a1.5 1.5 0 0 0-1.5-1.5h-3A1.5 1.5 0 0 0 9 4.5Z"/><path d="M8.5 10h7M8.5 14h7M8.5 18h4"/>',
  checklist: '<path d="m4 7 1.5 1.5L8 6"/><path d="M11 7h9M4 13l1.5 1.5L8 12"/><path d="M11 13h9m-16 6 1.5 1.5L8 18"/><path d="M11 19h9"/>',
  arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  warning: '<path d="m10.3 3.86-8.1 14A2 2 0 0 0 3.93 21h16.14a2 2 0 0 0 1.73-3.14l-8.1-14a2 2 0 0 0-3.46 0Z"/><path d="M12 9v4m0 4h.01"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
};

function icon(name, className = "") {
  return `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || ""}</svg>`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  })[character]);
}

function parseRoute() {
  const hash = window.location.hash;
  if (!hash.startsWith("#/")) return { path: "/dashboard", params: new URLSearchParams() };
  const [path, query = ""] = hash.slice(1).split("?");
  return { path, params: new URLSearchParams(query) };
}

function badgeClass(value) {
  if (value === "Confirmed Affected" || value === "Hold") return "badge badge--red";
  if (value === "Recalled") return "badge badge--red";
  if (value === "Potentially Affected" || value === "Verify" || value === "Review") return "badge badge--amber";
  if (value === "Not Matched" || value === "No match") return "badge badge--neutral";
  if (value === "Reviewed" || value === "Complete") return "badge badge--green";
  if (value === "Incomplete" || value === "Missing") return "badge badge--amber";
  return "badge badge--blue";
}

function statusBadge(value) {
  return `<span class="${badgeClass(value)}">${escapeHtml(value)}</span>`;
}

function pageHeader(title, description, action = "") {
  return `
    <div class="page-heading">
      <div>
        <h1>${title}</h1>
        <p class="page-description">${description}</p>
      </div>
      ${action}
    </div>`;
}

function buttonLink(label, href, kind = "button--primary", iconName = "") {
  return `<a class="button ${kind}" href="${href}">${iconName ? icon(iconName) : ""}<span>${label}</span></a>`;
}

function layout(path, content) {
  const activePath = path === "/assessment/new" || path.startsWith("/assessment/results")
    ? "/assessment/results"
    : path.startsWith("/evidence/")
      ? "/records"
      : path.startsWith("/worklist")
        ? "/worklist"
        : path;
  const nav = navItems.map((item) => `
    <a class="nav-link ${activePath === item.path ? "is-active" : ""}" href="#${item.path}" ${activePath === item.path ? 'aria-current="page"' : ""}>
      ${icon(item.icon)}
      <span>${item.label}</span>
    </a>`).join("");

  return `
    <div class="app-shell">
      <aside class="sidebar" aria-label="Main navigation">
        <a class="brand" href="#/dashboard" aria-label="Recall Desk dashboard">
          <span class="brand-mark" aria-hidden="true"><span></span><span></span><span></span></span>
          <span class="brand-copy"><strong>Recall Desk</strong><small>Traceability prototype</small></span>
        </a>
        <p class="nav-heading">Workspace</p>
        <nav class="primary-nav">${nav}</nav>
        <div class="sidebar-note">
          <span class="sidebar-note-mark" aria-hidden="true"></span>
          <p>A missing record calls for verification. It is not proof of safety.</p>
        </div>
        <div class="sidebar-foot">
          <span class="prototype-dot"></span>
          Interactive sample
        </div>
      </aside>
      <div class="workspace">
        <header class="topbar">
          <div class="topbar-context">
            <span class="context-mark" aria-hidden="true"></span>
            <span>Supplier recall scenario</span>
          </div>
          <span class="sample-label">Predetermined sample data</span>
        </header>
        <main id="main-content" class="main-content" tabindex="-1">${content}</main>
        <footer class="page-footer">
          <span>Prototype only. No live records, holds, or assessment calculations.</span>
          <span>Recommendations require human review.</span>
        </footer>
      </div>
    </div>`;
}

function dashboard() {
  const recentRows = [
    ["RC-2027-001", "Wheat Flour · FL-025", "Apr 14, 2027", "In review", "#/assessment/results"],
    ["RC-2027-002", "Milk Powder · MP-008", "Apr 08, 2027", "Completed", "#/assessment/results"],
  ];
  return `
    ${pageHeader(
      "Recall overview",
      "A clear view of the records connected to current supplier notifications.",
      buttonLink("New recall assessment", "#/assessment/new", "button--primary", "arrow")
    )}
    <section class="metric-grid" aria-label="Recall summary">
      <article class="metric metric--blue">
        <span class="metric-label">Active recalls</span>
        <strong class="metric-value">1</strong>
        <span class="metric-foot">Under assessment</span>
      </article>
      <article class="metric metric--red">
        <span class="metric-label">Confirmed affected</span>
        <strong class="metric-value">3</strong>
        <span class="metric-foot">Batches with a direct link</span>
      </article>
      <article class="metric metric--amber">
        <span class="metric-label">Potentially affected</span>
        <strong class="metric-value">2</strong>
        <span class="metric-foot">Need verification</span>
      </article>
      <article class="metric metric--slate">
        <span class="metric-label">Incomplete records</span>
        <strong class="metric-value">4</strong>
        <span class="metric-foot">Across the sample data</span>
      </article>
    </section>
    <section class="recall-panel" aria-labelledby="active-recall-title">
      <div class="recall-panel-main">
        <div class="recall-panel-top">
          <span class="eyebrow">Active supplier recall</span>
          ${statusBadge("In progress")}
        </div>
        <h2 id="active-recall-title">Wheat Flour <span>FL-025</span></h2>
        <p class="recall-reference">Recall RC-2027-001 · Supplier A · Apr 14, 2027</p>
        <p class="recall-reason">Supplier-issued product recall. The assessment illustrates confirmed, incomplete, and not-matched traceability paths.</p>
      </div>
      <div class="recall-panel-action">
        <span class="action-note">Supplier-issued product recall</span>
        ${buttonLink("View assessment", "#/assessment/results", "button--light", "arrow")}
      </div>
    </section>
    <section class="section-block" aria-labelledby="recent-heading">
      <div class="section-heading">
        <div>
          <h2 id="recent-heading">Recent assessments</h2>
          <p>One active scenario and one completed example.</p>
        </div>
        <a class="text-link" href="#/assessment/results">View recall assessments ${icon("arrow")}</a>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th scope="col">Recall</th><th scope="col">Affected item</th><th scope="col">Date</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Open</span></th></tr></thead>
          <tbody>
            ${recentRows.map(([id, item, date, status, href]) => `
              <tr>
                <td><a class="table-primary-link mono" href="${href}">${id}</a></td>
                <td>${item}</td><td>${date}</td>
                <td><span class="status-text ${status === "In review" ? "status-text--amber" : "status-text--green"}">${status}</span></td>
                <td><a class="row-action" href="${href}" aria-label="Open ${id}">${icon("arrow")}</a></td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <p class="table-footnote">All values shown here are predetermined demonstration data.</p>
    </section>`;
}

function records(route) {
  const selected = route.params.get("tab") || "batches";
  const tabs = [
    ["lots", "Ingredient lots"],
    ["batches", "Production batches"],
    ["products", "Products"],
    ["distribution", "Distribution records"],
  ];
  const tabLinks = tabs.map(([key, label]) => `
    <a class="tab-link ${selected === key ? "is-selected" : ""}" href="#/records?tab=${key}" ${selected === key ? 'aria-current="page"' : ""}>${label}</a>`).join("");
  const content = {
    batches: `
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th scope="col">Batch</th><th scope="col">Product</th><th scope="col">Production date</th><th scope="col">Ingredient records</th><th scope="col">Distribution</th><th scope="col"><span class="sr-only">Details</span></th></tr></thead>
          <tbody>${["B-104", "B-107", "B-112", "B-114"].map((id) => {
            const item = batches.find((batch) => batch.id === id);
        const href = item.link;
            return `<tr>
              <td>${href ? `<a class="table-primary-link mono" href="${href}">${item.id}</a>` : `<span class="table-primary-link mono">${item.id}</span>`}</td>
              <td>${item.product}</td><td>${item.date}, 2027</td>
              <td>${statusBadge(item.ingredients)}</td><td>${statusBadge(item.distribution)}</td>
              <td>${href ? `<a class="text-link compact-link" href="${href}">View traceability</a>` : `<span class="muted">—</span>`}</td>
            </tr>`;
          }).join("")}</tbody>
        </table>
      </div>
      <p class="table-footnote">Four representative production batches from the sample scenario.</p>`,
    lots: `
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th scope="col">Lot number</th><th scope="col">Ingredient</th><th scope="col">Supplier</th><th scope="col">Record status</th><th scope="col">Recall note</th></tr></thead>
          <tbody>
            <tr><td class="mono">FL-025</td><td>Wheat Flour</td><td>Supplier A</td><td>${statusBadge("Complete")}</td><td>${statusBadge("Recalled")}</td></tr>
            <tr><td class="mono">FL-026</td><td>Wheat Flour</td><td>Supplier B</td><td>${statusBadge("Complete")}</td><td>Not part of this recall</td></tr>
            <tr><td class="mono">SG-014</td><td>Sugar</td><td>Supplier C</td><td>${statusBadge("Complete")}</td><td>—</td></tr>
            <tr><td class="mono">MP-008</td><td>Milk Powder</td><td>Supplier A</td><td>${statusBadge("Complete")}</td><td>Separate recall example</td></tr>
            <tr><td class="mono">VO-011</td><td>Vegetable Oil</td><td>Supplier B</td><td>${statusBadge("Complete")}</td><td>—</td></tr>
          </tbody>
        </table>
      </div>`,
    products: `
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th scope="col">Product</th><th scope="col">Pack size</th><th scope="col">Sample batches</th><th scope="col">Record coverage</th></tr></thead>
          <tbody>
            <tr><td>Bread Mix</td><td>500g</td><td class="mono">B-104, B-107</td><td>${statusBadge("Incomplete")}</td></tr>
            <tr><td>Pancake Mix</td><td>250g</td><td class="mono">B-112</td><td>${statusBadge("Complete")}</td></tr>
            <tr><td>Cookie Mix</td><td>400g</td><td class="mono">B-114</td><td>${statusBadge("Incomplete")}</td></tr>
          </tbody>
        </table>
      </div>`,
    distribution: `
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th scope="col">Distribution record</th><th scope="col">Batch</th><th scope="col">Destination</th><th scope="col">Record status</th></tr></thead>
          <tbody>
            <tr><td class="mono">D-018</td><td class="mono">B-104</td><td>Regional DC North</td><td>${statusBadge("Complete")}</td></tr>
            <tr><td class="mono">D-019</td><td class="mono">B-105</td><td>Retail group West</td><td>${statusBadge("Complete")}</td></tr>
            <tr><td class="mono">D-020</td><td class="mono">B-112</td><td>Retail group Central</td><td>${statusBadge("Complete")}</td></tr>
            <tr><td class="mono">D-021</td><td class="mono">B-107</td><td>Retail group East</td><td>${statusBadge("Complete")}</td></tr>
            <tr><td class="mono">D-022</td><td class="mono">B-114</td><td>Destination unavailable</td><td>${statusBadge("Missing")}</td></tr>
          </tbody>
        </table>
      </div>`,
  };

  return `
    ${pageHeader("Traceability records", "A small set of supplier, ingredient, batch, product, and distribution examples.")}
    <section class="surface records-surface" aria-label="Traceability record tables">
      <nav class="tabs" aria-label="Record type">${tabLinks}</nav>
      <div class="tab-content">${content[selected] || content.batches}</div>
    </section>
    <aside class="inline-note">${icon("warning")}<p>These tables represent sample records only. An incomplete link is shown as unresolved—not as evidence that a batch is unaffected.</p></aside>`;
}

function assessmentForm() {
  return `
    ${pageHeader("Create recall assessment", "Enter the supplier notice details for the sample FL-025 scenario.")}
    <div class="form-layout">
      <form class="form-surface" id="assessment-form" autocomplete="off">
        <div class="form-intro">
          <span class="step-mark">Recall details</span>
          <p>The fields are prefilled for the demonstration. You can change them, but the next screen always shows the predetermined sample results.</p>
        </div>
        <div class="form-grid">
          <div class="field">
            <label for="recall-reference">Recall reference</label>
            <input id="recall-reference" name="recallReference" type="text" value="RC-2027-001" autocomplete="off" />
          </div>
          <div class="field">
            <label for="recall-type">Recall type</label>
            <select id="recall-type" name="recallType">
              <option selected>Ingredient recall</option>
              <option>Product recall</option>
            </select>
          </div>
          <div class="field">
            <label for="ingredient">Affected ingredient</label>
            <select id="ingredient" name="ingredient">
              <option selected>Wheat Flour</option>
              <option>Milk Powder</option>
              <option>Sugar</option>
            </select>
          </div>
          <div class="field">
            <label for="lot-number">Affected lot number</label>
            <input id="lot-number" name="lotNumber" type="text" value="FL-025" autocomplete="off" spellcheck="false" />
          </div>
          <div class="field">
            <label for="supplier">Supplier</label>
            <select id="supplier" name="supplier">
              <option selected>Supplier A</option>
              <option>Supplier B</option>
              <option>Supplier C</option>
            </select>
          </div>
          <div class="field">
            <label for="recall-date">Recall date</label>
            <input id="recall-date" name="recallDate" type="date" value="2027-04-14" />
          </div>
          <div class="field field--wide">
            <label for="reason">Reason</label>
            <textarea id="reason" name="reason" rows="3">Supplier notified the company that ingredient lot FL-025 is subject to recall.</textarea>
          </div>
          <div class="field field--wide">
            <label for="notes">Notes <span class="label-optional">Optional</span></label>
            <textarea id="notes" name="notes" rows="2" placeholder="Add context for this sample assessment…"></textarea>
          </div>
        </div>
        <div class="form-actions">
          <a class="button button--secondary" href="#/dashboard">Cancel</a>
          <button class="button button--primary" type="submit">Run recall assessment ${icon("arrow")}</button>
        </div>
      </form>
      <aside class="form-aside">
        <div class="aside-mark">${icon("clipboard")}</div>
        <h2>What happens next?</h2>
        <p>The prototype opens a fixed result set to show how recorded, incomplete, and not-matched batches could be presented.</p>
        <ul class="aside-list">
          <li><span class="dot dot--red"></span>Confirmed connections</li>
          <li><span class="dot dot--amber"></span>Unresolved records</li>
          <li><span class="dot dot--gray"></span>No documented match</li>
        </ul>
        <p class="small-disclaimer">No calculations or data updates occur.</p>
      </aside>
    </div>`;
}

const filters = [
  ["all", "All", null],
  ["confirmed", "Confirmed affected", "Confirmed Affected"],
  ["potential", "Potentially affected", "Potentially Affected"],
  ["not-matched", "Not matched", "Not Matched"],
];

function results(route) {
  const current = route.params.get("filter") || "all";
  const filter = filters.find(([key]) => key === current) || filters[0];
  const visible = filter[2] ? batches.filter((item) => item.classification === filter[2]) : batches;
  return `
    ${pageHeader("Recall assessment", "Predetermined impact examples for the Wheat Flour FL-025 supplier recall.")}
    <section class="assessment-summary" aria-label="Assessment details">
      <div class="summary-identity">
        <span class="eyebrow">Recall RC-2027-001</span>
        <h2>Wheat Flour <span class="mono">FL-025</span></h2>
        <p>Supplier A · April 14, 2027</p>
      </div>
      <div class="summary-state">
        <span class="summary-label">Assessment status</span>
        ${statusBadge("Needs review")}
      </div>
      <a class="summary-edit" href="#/assessment/new">View recall details</a>
    </section>
    <section class="result-counts" aria-label="Batch classification totals">
      <a class="result-count result-count--red" href="#/assessment/results?filter=confirmed">
        <span>Confirmed affected</span><strong>3</strong><small>batches</small>
      </a>
      <a class="result-count result-count--amber" href="#/assessment/results?filter=potential">
        <span>Potentially affected</span><strong>2</strong><small>batches</small>
      </a>
      <a class="result-count result-count--neutral" href="#/assessment/results?filter=not-matched">
        <span>Not matched</span><strong>5</strong><small>batches</small>
      </a>
    </section>
    <aside class="notice notice--warning" aria-label="Assessment notice">
      ${icon("warning")}
      <div>
        <strong>Classification is based on available records.</strong>
        <p>“Not matched” means no documented connection was identified. It does not independently certify product safety. Recommendations remain subject to human review.</p>
      </div>
    </aside>
    <section class="section-block results-section" aria-labelledby="results-heading">
      <div class="section-heading">
        <div>
          <h2 id="results-heading">Batch results</h2>
          <p>${visible.length} ${visible.length === 1 ? "batch" : "batches"} shown · Select a record to review its evidence.</p>
        </div>
      </div>
      <nav class="filter-tabs" aria-label="Filter batch results">
        ${filters.map(([key, label]) => `<a class="filter-tab ${current === key ? "is-selected" : ""}" href="#/assessment/results?filter=${key}" ${current === key ? 'aria-current="page"' : ""}>${label}${key === "confirmed" ? `<span>3</span>` : key === "potential" ? `<span>2</span>` : key === "not-matched" ? `<span>5</span>` : ""}</a>`).join("")}
      </nav>
      <div class="table-wrap">
        <table class="data-table results-table">
          <thead><tr><th scope="col">Batch</th><th scope="col">Product</th><th scope="col">Classification</th><th scope="col">Why</th><th scope="col">Suggested action</th><th scope="col"><span class="sr-only">Evidence</span></th></tr></thead>
          <tbody>${visible.map((item) => `
            <tr>
              <td><span class="table-primary-link mono">${item.id}</span></td>
              <td>${item.product}</td>
              <td>${statusBadge(item.classification)}</td>
              <td class="reason-cell">${item.reason}</td>
              <td>${statusBadge(item.action)}</td>
              <td>${item.link ? `<a class="text-link compact-link" href="${item.link}">View evidence</a>` : `<span class="muted">—</span>`}</td>
            </tr>`).join("")}</tbody>
        </table>
      </div>
      <p class="table-footnote">Sample assessment: totals illustrate a scenario and are not calculated from live records.</p>
    </section>`;
}

function chainNode(title, detail, variant = "") {
  return `<li class="chain-node ${variant}">
    <span class="chain-node-label">${title}</span>
    <strong>${detail}</strong>
  </li>`;
}

function evidence(batchId) {
  const sample = batches.find((item) => item.id === batchId) || batches.find((item) => item.id === "B-107");
  const id = sample.id;
  const confirmed = id === "B-104";
  const notMatched = id === "B-112";
  const missing = !confirmed && !notMatched;
  const classification = sample.classification;
  const product = sample.product;
  const supplier = notMatched ? "Supplier B" : "Supplier A";
  const ingredientLot = confirmed ? "FL-025" : notMatched ? "FL-026" : "Record missing";
  const distribution = confirmed ? "D-018" : notMatched ? "D-020" : "D-021";
  const action = confirmed ? "Hold" : missing ? "Verify before release" : "No recall match identified";
  return `
    <div class="backline"><a class="text-link" href="#/assessment/results">${icon("arrow")}Back to results</a><span>Recall RC-2027-001</span></div>
    ${pageHeader(`Batch ${id}`, `${confirmed ? "Direct traceability evidence connects this batch to recalled lot FL-025." : missing ? "One important connection is missing, so this batch cannot be excluded." : "The available records identify a different ingredient lot, not FL-025."}`, statusBadge(classification))}
    <section class="evidence-overview">
      <div><span class="eyebrow">Product</span><h2>${product}</h2><p>Production date · ${sample.date}, 2027</p></div>
      <div class="action-recommendation ${confirmed ? "action-recommendation--red" : missing ? "action-recommendation--amber" : "action-recommendation--neutral"}">
        <span>${notMatched ? "Assessment output" : "Recommended action"}</span><strong>${action}</strong>
        <small>${confirmed ? "Direct FL-025 connection" : missing ? "Verify production records before release" : "No documented FL-025 connection in this sample"}</small>
      </div>
    </section>
    <section class="section-block chain-section" aria-labelledby="chain-title">
      <div class="section-heading">
        <div><h2 id="chain-title">Traceability chain</h2><p>${missing ? "The batch exists, but the ingredient-lot connection is unavailable." : "Recorded links connect the recalled lot to this batch."}</p></div>
        <span class="chain-reference">${distribution} · distribution record</span>
      </div>
      ${missing ? `<div class="missing-callout">${icon("warning")}<strong>Ingredient lot record missing</strong><span>The records cannot confirm whether FL-025 was used.</span></div>` : ""}
      <ol class="trace-chain" aria-label="Traceability from supplier to distribution">
        ${chainNode("Supplier", supplier)}
        ${chainNode("Ingredient", "Wheat Flour")}
        ${chainNode("Ingredient lot", ingredientLot, missing ? "chain-node--missing" : confirmed ? "chain-node--recalled" : "chain-node--unmatched")}
        ${chainNode("Production batch", id)}
        ${chainNode("Product", product)}
        ${chainNode("Distribution", distribution)}
      </ol>
    </section>
    <div class="evidence-grid">
      <section class="evidence-list evidence-list--available" aria-labelledby="available-title">
        <div class="evidence-list-heading"><span class="evidence-icon evidence-icon--green">${icon("check")}</span><div><h2 id="available-title">Available evidence</h2><p>Records present in this sample</p></div></div>
        <ul>
          <li>Production batch ${id} exists.</li>
          <li>Wheat flour was used in production.</li>
          <li>Batch was produced during the relevant period.</li>
          <li>Distribution record ${distribution} exists.</li>
          ${confirmed ? "<li>FL-025 is explicitly recorded in the batch.</li>" : notMatched ? "<li>FL-026 is explicitly recorded instead of recalled lot FL-025.</li>" : ""}
        </ul>
      </section>
      <section class="evidence-list evidence-list--missing" aria-labelledby="unresolved-title">
        <div class="evidence-list-heading"><span class="evidence-icon evidence-icon--amber">${icon("warning")}</span><div><h2 id="unresolved-title">${missing ? "Missing or unresolved" : "Assessment basis"}</h2><p>${missing ? "What the records cannot establish" : "Why this is a confirmed match"}</p></div></div>
        <ul>
          ${missing ? "<li>Ingredient lot number is unavailable.</li><li>Available records cannot confirm whether FL-025 was used.</li>" : confirmed ? "<li>The batch record names the recalled lot FL-025.</li><li>This is a documented path, not an automated safety decision.</li>" : "<li>No FL-025 connection is documented in this sample.</li><li>A different recorded lot does not independently certify product safety.</li>"}
        </ul>
      </section>
    </div>
    <section class="explanation-panel">
      <div class="explanation-copy">
        <span class="eyebrow">Classification explanation</span>
        <h2>${missing ? "Why potentially affected?" : confirmed ? "Why confirmed affected?" : "Why not matched?"}</h2>
        <p>${missing
          ? "The ingredient lot used in production batch B-107 is not recorded. Because the available records cannot confirm whether recalled lot FL-025 was used, the batch cannot be excluded from this assessment."
          : confirmed
            ? "A recorded traceability path connects recalled ingredient lot FL-025 to production batch B-104. The intended recommendation is to hold the batch for human review."
            : "The available records identify wheat flour lot FL-026 in batch B-112, rather than recalled lot FL-025. No documented connection was identified in this sample; that does not independently certify product safety."}</p>
      </div>
      <div class="explanation-actions">
        <span>${notMatched ? "Assessment limit" : "Intended next step"}</span>
        <strong>${missing ? "Verify production records" : confirmed ? "Hold pending review" : "No match identified"}</strong>
        <small>${missing ? "A temporary hold may be considered while records are checked." : confirmed ? "Review the recorded connection before acting." : "Not matched is not a safety certification."}</small>
      </div>
    </section>
    <div class="bottom-actions">
      ${missing ? buttonLink("Add to containment worklist", "#/worklist?added=" + id, "button--primary") : confirmed ? buttonLink("Open containment worklist", "#/worklist?added=" + id, "button--primary") : `<a class="button button--primary" href="#/assessment/results?filter=not-matched">Back to not-matched results</a>`}
      ${!notMatched ? `<a class="button button--secondary" href="#/assessment/results">Back to results</a>` : ""}
      ${missing ? `<a class="text-link secondary-case-link" href="#/evidence/B-104">Compare confirmed example ${icon("arrow")}</a>` : ""}
    </div>`;
}

function worklist(route) {
  const reviewed = route.params.get("reviewed") === "B-107";
  const added = route.params.get("added");
  return `
    ${pageHeader("Containment worklist", "Recommended holds and verification steps for human review.")}
    ${added ? `<div class="inline-feedback" role="status">${icon("check")}<p><strong>${added} is included in this sample worklist.</strong> No inventory status or record has been changed.</p></div>` : ""}
    <section class="worklist-overview">
      <div><span class="eyebrow">Recall RC-2027-001</span><h2>Items requiring action</h2><p>Five batches are shown for this sample scenario.</p></div>
      <div class="worklist-count"><strong>5</strong><span>items</span></div>
    </section>
    <aside class="notice notice--info">${icon("clipboard")}<div><strong>Recommendations are not inventory actions.</strong><p>This prototype represents a review workflow only. Confirmed holds and verification steps require an authorized person to assess the evidence.</p></div></aside>
    <section class="section-block" aria-labelledby="worklist-table-title">
      <div class="section-heading"><div><h2 id="worklist-table-title">Review queue</h2><p>Sample review states are not saved to a database.</p></div></div>
      <div class="table-wrap">
        <table class="data-table worklist-table">
          <thead><tr><th scope="col">Batch</th><th scope="col">Classification</th><th scope="col">Suggested action</th><th scope="col">Reason</th><th scope="col">Review status</th><th scope="col"><span class="sr-only">Action</span></th></tr></thead>
          <tbody>${workItems.map((item) => {
            const isReviewed = reviewed && item.id === "B-107";
            const evidenceHref = item.id === "B-104" ? "#/evidence/B-104" : item.id === "B-107" ? "#/evidence/B-107" : "#/assessment/results";
            const status = isReviewed ? "Reviewed" : item.id === "B-107" ? "Needs verification" : item.id === "B-114" ? "Needs review" : "Pending";
            const action = isReviewed
              ? `<a class="text-link compact-link" href="#/worklist">Show pending state</a>`
              : item.id === "B-107"
                ? `<a class="button button--small button--secondary" href="#/worklist?reviewed=B-107">Mark reviewed</a>`
                : `<a class="text-link compact-link" href="${evidenceHref}">Review</a>`;
            return `<tr>
              <td><a class="table-primary-link mono" href="${evidenceHref}">${item.id}</a></td>
              <td>${statusBadge(item.classification)}</td>
              <td>${statusBadge(item.action)}</td>
              <td class="reason-cell">${item.reason}</td>
              <td>${isReviewed ? `<span class="status-text status-text--green">${status}</span>` : `<span class="status-text ${item.id === "B-107" || item.id === "B-114" ? "status-text--amber" : "status-text--neutral"}">${status}</span>`}</td>
              <td>${action}</td>
            </tr>`;
          }).join("")}</tbody>
        </table>
      </div>
      <p class="table-footnote">“Mark reviewed” opens a mock reviewed state; it does not update or persist a record.</p>
    </section>
    <div class="bottom-actions">${buttonLink("Back to assessment", "#/assessment/results", "button--secondary")}${buttonLink("Return to dashboard", "#/dashboard", "button--secondary")}</div>`;
}

function render() {
  const route = parseRoute();
  let content;
  let activePath = route.path;

  if (route.path === "/records") content = records(route);
  else if (route.path === "/assessment/new") content = assessmentForm();
  else if (route.path === "/assessment/results") content = results(route);
  else if (route.path.startsWith("/evidence/")) {
    content = evidence(route.path.split("/").at(-1));
    activePath = route.path;
  } else if (route.path === "/worklist") content = worklist(route);
  else content = dashboard();

  document.querySelector("#app").innerHTML = layout(activePath, content);
  document.title = `${route.path === "/dashboard" ? "Overview" : route.path === "/records" ? "Traceability records" : route.path.startsWith("/evidence") ? "Batch evidence" : route.path === "/worklist" ? "Containment worklist" : route.path === "/assessment/new" ? "Create assessment" : "Recall assessment"} — Recall Desk`;

  const form = document.querySelector("#assessment-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      window.location.hash = "/assessment/results?filter=all";
    });
  }
}

window.addEventListener("hashchange", () => {
  if (!window.location.hash.startsWith("#/")) return;
  render();
  const main = document.querySelector("#main-content");
  main?.focus({ preventScroll: true });
  main?.scrollIntoView({ block: "start" });
});
render();
