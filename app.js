/**
 * Clean, Lightweight Portfolio Script — Adedeji Michael Mayowa
 * Renders verified data from portfolio-data.js with simple 2-report switching.
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value ?? "";
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2600);
  }

  async function copyEmail(message) {
    const email = data.profile.email;
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      showToast(message || `Copied ${email} to clipboard.`);
    } catch (_) {
      const tmp = document.createElement("textarea");
      tmp.value = email;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand("copy");
      document.body.removeChild(tmp);
      showToast(message || `Copied ${email} to clipboard.`);
    }
  }

  /* 1. Hero & Statement */
  function renderHeroAndStatement() {
    const { profile, statement } = data;
    setText("hero-name", profile.fullName);
    setText("hero-summary", profile.heroSummary);
    setText("footer-year", new Date().getFullYear().toString());

    const stmtEl = document.getElementById("statement-content");
    if (stmtEl) {
      stmtEl.innerHTML = statement.paragraphs
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join("");
    }
  }

  /* 2. Report 1: Botium Toys Audit */
  function renderBotiumReport() {
    const ra = data.riskAssessment;
    const controls = ra.controls || [];
    const compliance = ra.compliance || [];
    const recs = ra.recommendations || [];

    setText("ra-eyebrow", ra.eyebrow);
    setText("ra-title", ra.engagementTitle);
    setText("ra-subtitle", ra.engagementSubtitle);
    setText("ra-score-badge", `Risk Score: ${ra.riskScore} / ${ra.riskScoreMax} (${ra.riskRating})`);

    const controlsYes = controls.filter((c) => c.inPlace).length;
    const compYes = compliance.filter((c) => c.compliant).length;

    const strip = document.getElementById("ra-summary-strip");
    if (strip) {
      strip.innerHTML = `
        <div class="summary-stat">
          <strong>${controlsYes} of ${controls.length}</strong>
          <span>Security controls in place</span>
        </div>
        <div class="summary-stat">
          <strong>${compYes} of ${compliance.length}</strong>
          <span>Compliance practices met</span>
        </div>
        <div class="summary-stat">
          <strong>${recs.length}</strong>
          <span>Stakeholder recommendations</span>
        </div>`;
    }

    const ctrlEl = document.getElementById("controls-table");
    if (ctrlEl) {
      ctrlEl.innerHTML = `
        <table class="clean-table">
          <thead>
            <tr>
              <th>Control</th>
              <th>Category</th>
              <th>In Place</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            ${controls
              .map(
                (c) => `
                <tr>
                  <td class="td-strong">${escapeHtml(c.control)}</td>
                  <td>${escapeHtml(c.category)}</td>
                  <td>${c.inPlace ? '<span class="tag-yes">Yes</span>' : '<span class="tag-no">No</span>'}</td>
                  <td>${escapeHtml(c.notes)}</td>
                </tr>`
              )
              .join("")}
          </tbody>
        </table>`;
    }

    const compEl = document.getElementById("compliance-table");
    if (compEl) {
      compEl.innerHTML = `
        <table class="clean-table">
          <thead>
            <tr>
              <th>Standard</th>
              <th>Best Practice</th>
              <th>Adherent</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            ${compliance
              .map(
                (item) => `
                <tr>
                  <td><span class="std-badge">${escapeHtml(item.standard)}</span></td>
                  <td class="td-strong">${escapeHtml(item.bestPractice)}</td>
                  <td>${item.compliant ? '<span class="tag-yes">Yes</span>' : '<span class="tag-no">No</span>'}</td>
                  <td>${escapeHtml(item.notes)}</td>
                </tr>`
              )
              .join("")}
          </tbody>
        </table>`;
    }

    const recEl = document.getElementById("recommendations-list");
    if (recEl) {
      recEl.innerHTML = recs
        .map(
          (r) => `
          <li>
            <strong>${escapeHtml(r.title)} (${escapeHtml(r.priority)}):</strong>
            ${escapeHtml(r.details)}
          </li>`
        )
        .join("");
    }
  }

  /* 3. Report 2: Network DoS Incident */
  function renderDoSReport() {
    const ir = data.incidentReport;
    if (!ir) return;

    setText("ir-eyebrow", ir.eyebrow);
    setText("ir-title", ir.title);
    setText("ir-subtitle", ir.subtitle);
    setText("ir-status-badge", ir.statusBadge);
    setText("ir-summary", ir.summary);

    const metaEl = document.getElementById("ir-meta-grid");
    if (metaEl) {
      const fields = [
        ["Organization", ir.meta.organizationType],
        ["Incident Type", ir.meta.incidentType],
        ["Primary Impact", ir.meta.primaryImpact],
        ["Duration", ir.meta.incidentDuration],
        ["Framework", ir.meta.frameworkApplied],
        ["Prepared By", ir.meta.preparedBy]
      ];
      metaEl.innerHTML = fields
        .map(
          ([label, val]) => `
          <div>
            <dt>${escapeHtml(label)}</dt>
            <dd>${escapeHtml(val)}</dd>
          </div>`
        )
        .join("");
    }

    const narEl = document.getElementById("ir-narrative");
    if (narEl) {
      narEl.innerHTML = (ir.narrative || [])
        .map(
          (step) => `
          <div class="item-card">
            <h5>${escapeHtml(step.phase)}. ${escapeHtml(step.title)}</h5>
            <p>${escapeHtml(step.body)}</p>
          </div>`
        )
        .join("");
    }

    const csfEl = document.getElementById("ir-csf");
    if (csfEl) {
      csfEl.innerHTML = (ir.csfFunctions || [])
        .map(
          (fn) => `
          <div class="item-card">
            <h5>${escapeHtml(fn.fn)}</h5>
            <ul>
              ${fn.items
                .map(
                  (pt) => `<li><strong>${escapeHtml(pt.label)}:</strong> ${escapeHtml(pt.detail)}</li>`
                )
                .join("")}
            </ul>
          </div>`
        )
        .join("");
    }

    const refEl = document.getElementById("ir-reflections");
    if (refEl) {
      refEl.innerHTML = (ir.reflections || [])
        .map(
          (r) => `
          <div class="item-card">
            <h5>${escapeHtml(r.title)}</h5>
            <p>${escapeHtml(r.body)}</p>
          </div>`
        )
        .join("");
    }
  }

  /* 4. Report 3: Vulnerability Assessment Report */
  function renderVulnerabilityReport() {
    const vr = data.vulnerabilityReport;
    if (!vr) return;

    setText("vr-eyebrow", vr.eyebrow);
    setText("vr-title", vr.title);
    setText("vr-subtitle", vr.subtitle);
    setText("vr-badge", vr.badge);
    setText("vr-system", vr.systemDescription);
    setText("vr-scope", vr.scope);
    setText("vr-purpose", vr.purpose);
    setText("vr-scoring-guide", vr.scoringGuide);
    setText("vr-approach", vr.approach);
    setText("vr-remediation", vr.remediationStrategy);

    const metaEl = document.getElementById("vr-meta-grid");
    if (metaEl) {
      const fields = [
        ["Report Date", vr.meta.reportDate],
        ["Assessment Period", vr.meta.assessmentPeriod],
        ["Framework", vr.meta.framework],
        ["Prepared By", vr.meta.preparedBy]
      ];
      metaEl.innerHTML = fields
        .map(
          ([label, val]) => `
          <div>
            <dt>${escapeHtml(label)}</dt>
            <dd>${escapeHtml(val)}</dd>
          </div>`
        )
        .join("");
    }

    const tableEl = document.getElementById("vr-risk-table");
    if (tableEl) {
      tableEl.innerHTML = `
        <table class="clean-table">
          <thead>
            <tr>
              <th>Threat Source</th>
              <th>Threat Event</th>
              <th>Likelihood</th>
              <th>Severity</th>
              <th>Risk</th>
            </tr>
          </thead>
          <tbody>
            ${(vr.risks || [])
              .map(
                (row) => `
                <tr>
                  <td class="td-strong">${escapeHtml(row.threatSource)}</td>
                  <td>${escapeHtml(row.threatEvent)}</td>
                  <td>${escapeHtml(row.likelihood)}</td>
                  <td>${escapeHtml(row.severity)}</td>
                  <td><span class="tag-no">${escapeHtml(row.risk)}</span></td>
                </tr>`
              )
              .join("")}
          </tbody>
        </table>`;
    }
  }

  /* 5. Report 4: Incident Handler's Journal */
  function renderJournalReport() {
    const jr = data.journalReport;
    if (!jr) return;

    setText("jr-eyebrow", jr.eyebrow);
    setText("jr-title", jr.title);
    setText("jr-subtitle", jr.subtitle);
    setText("jr-badge", jr.badge);
    setText("jr-description", jr.description);
    setText("jr-tools", jr.toolsUsed);
    setText("jr-notes", jr.additionalNotes);
    setText("jr-takeaway", jr.keyTakeaway);

    const metaEl = document.getElementById("jr-meta-grid");
    if (metaEl) {
      const fields = [
        ["Date", jr.meta.date],
        ["Entry", jr.meta.entry],
        ["Sector", jr.meta.sector],
        ["Attack Vector", jr.meta.vector]
      ];
      metaEl.innerHTML = fields
        .map(
          ([label, val]) => `
          <div>
            <dt>${escapeHtml(label)}</dt>
            <dd>${escapeHtml(val)}</dd>
          </div>`
        )
        .join("");
    }

    const wsEl = document.getElementById("jr-five-ws");
    if (wsEl) {
      wsEl.innerHTML = (jr.fiveWs || [])
        .map(
          (item) => `
          <div class="item-card">
            <h5>${escapeHtml(item.question)}</h5>
            <p>${escapeHtml(item.answer)}</p>
          </div>`
        )
        .join("");
    }
  }

  /* 4. Skills & Contact */
  function renderSkillsAndContact() {
    const skillsEl = document.getElementById("skills-grid");
    if (skillsEl) {
      skillsEl.innerHTML = (data.skills || [])
        .map(
          (group) => `
          <div class="skill-card">
            <h3>${escapeHtml(group.domain)}</h3>
            <ul>
              ${group.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>
          </div>`
        )
        .join("");
    }

    const email = data.profile.email;
    setText("contact-email", email);
    const mailto = document.getElementById("contact-mailto");
    if (mailto && email) {
      mailto.href = `mailto:${email}?subject=Cybersecurity%20Analyst%20Inquiry`;
    }
    const gmail = document.getElementById("contact-gmail");
    if (gmail && email) {
      gmail.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=Cybersecurity%20Analyst%20Inquiry`;
    }
  }

  /* Interactions */
  function bindEvents() {
    // Simple 2-report switcher
    document.querySelectorAll(".switch-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.report;
        document.querySelectorAll(".switch-btn").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        document.querySelectorAll("[data-report-panel]").forEach((panel) => {
          panel.hidden = panel.dataset.reportPanel !== target;
        });
      });
    });

    // Save PDF
    const printBtn = document.getElementById("btn-print");
    if (printBtn) printBtn.addEventListener("click", () => window.print());

    // Mail app button: also copy address & notify in case no desktop mail app is configured
    const contactMailto = document.getElementById("contact-mailto");
    if (contactMailto) {
      contactMailto.addEventListener("click", () => {
        copyEmail(`Opening email — ${data.profile.email} also copied!`);
      });
    }

    // Copy Email
    const copyBtn = document.getElementById("btn-copy-email");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        copyEmail(`Copied ${data.profile.email} to clipboard.`);
      });
    }
  }

  renderHeroAndStatement();
  renderBotiumReport();
  renderDoSReport();
  renderVulnerabilityReport();
  renderJournalReport();
  renderSkillsAndContact();
  bindEvents();
})();
