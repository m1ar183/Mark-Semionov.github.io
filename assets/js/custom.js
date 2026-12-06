document.addEventListener("DOMContentLoaded", () => {
  const ratingPairs = [
    { inputId: "rating-clarity", outputId: "rating-clarity-val", errorId: "error-rating-clarity", defaultVal: "7" },
    { inputId: "rating-skills", outputId: "rating-skills-val", errorId: "error-rating-skills", defaultVal: "8" },
    { inputId: "rating-design", outputId: "rating-design-val", errorId: "error-rating-design", defaultVal: "9" }
  ];

  const contactForm = document.getElementById("cv-contact-form");
  const resultBox = document.getElementById("form-submission-result");
  const clearBtn = document.getElementById("clear-form-btn");

  const firstNameInput = document.getElementById("first-name");
  const lastNameInput = document.getElementById("last-name");
  const emailInput = document.getElementById("email-address");
  const phoneInput = document.getElementById("phone-number");
  const addressInput = document.getElementById("address");

  if (contactForm) {
    const submitBtn = contactForm.querySelector('button[type="submit"]');

    // Format digits into Lithuanian format: +370 6xx xxxxx (max 8 digits after 370)
    const formatLithuanianPhone = (rawValue) => {
      let digits = rawValue.replace(/\D/g, "");

      // Allow user to type starting with 370... or just the 8 local digits (e.g. 61234567)
      if (digits.startsWith("370")) {
        digits = digits.slice(3);
      } else if (digits.startsWith("8") && digits.length > 1) {
        digits = digits.slice(1);
      }

      digits = digits.slice(0, 8);

      if (digits.length === 0) return "";
      if (digits.length <= 3) return `+370 ${digits}`;
      return `+370 ${digits.slice(0, 3)} ${digits.slice(3)}`;
    };

    const setFieldError = (input, errorId, message) => {
      const errorEl = errorId ? document.getElementById(errorId) : null;
      if (message) {
        input?.classList.add("is-invalid-field");
        if (errorEl) {
          errorEl.textContent = message;
          errorEl.classList.add("is-visible");
        }
      } else {
        input?.classList.remove("is-invalid-field");
        if (errorEl) {
          errorEl.textContent = "";
          errorEl.classList.remove("is-visible");
        }
      }
    };

    const validateFirstName = () => {
      if (!firstNameInput) return true;
      const val = firstNameInput.value.trim();
      if (!val) {
        setFieldError(firstNameInput, "error-first-name", "First name is required.");
        return false;
      }
      if (!/^[\p{L}\s'-]+$/u.test(val)) {
        setFieldError(firstNameInput, "error-first-name", "First name may contain letters only.");
        return false;
      }
      setFieldError(firstNameInput, "error-first-name", "");
      return true;
    };

    const validateLastName = () => {
      if (!lastNameInput) return true;
      const val = lastNameInput.value.trim();
      if (!val) {
        setFieldError(lastNameInput, "error-last-name", "Last name is required.");
        return false;
      }
      if (!/^[\p{L}\s'-]+$/u.test(val)) {
        setFieldError(lastNameInput, "error-last-name", "Last name may contain letters only.");
        return false;
      }
      setFieldError(lastNameInput, "error-last-name", "");
      return true;
    };

    const validateEmail = () => {
      if (!emailInput) return true;
      const val = emailInput.value.trim();
      if (!val) {
        setFieldError(emailInput, "error-email-address", "Email address is required.");
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) {
        setFieldError(emailInput, "error-email-address", "Please enter a valid email address.");
        return false;
      }
      setFieldError(emailInput, "error-email-address", "");
      return true;
    };

    const validatePhone = () => {
      if (!phoneInput) return true;
      const val = phoneInput.value.trim();
      if (!val) {
        setFieldError(phoneInput, "error-phone-number", "Phone number is required (+370 6xx xxxxx).");
        return false;
      }
      if (!/^\+370 6\d{2} \d{5}$/.test(val)) {
        setFieldError(phoneInput, "error-phone-number", "Format must be +370 6xx xxxxx (11 digits total).");
        return false;
      }
      setFieldError(phoneInput, "error-phone-number", "");
      return true;
    };

    const validateAddress = () => {
      if (!addressInput) return true;
      const val = addressInput.value.trim();
      if (!val) {
        setFieldError(addressInput, "error-address", "Address is required.");
        return false;
      }
      setFieldError(addressInput, "error-address", "");
      return true;
    };

    const validateRatings = () => {
      let allValid = true;
      ratingPairs.forEach(({ inputId, outputId, errorId }) => {
        const input = document.getElementById(inputId);
        const output = document.getElementById(outputId);
        if (!input) return;
        const num = Number(input.value);
        if (output) output.textContent = input.value;

        if (!Number.isInteger(num) || num < 1 || num > 10) {
          setFieldError(input, errorId, "Rating must be between 1 and 10.");
          allValid = false;
        } else {
          setFieldError(input, errorId, "");
        }
      });
      return allValid;
    };

    const validateAllSilent = () => {
      const fn = firstNameInput?.value.trim() || "";
      const ln = lastNameInput?.value.trim() || "";
      const em = emailInput?.value.trim() || "";
      const ph = phoneInput?.value.trim() || "";
      const ad = addressInput?.value.trim() || "";

      const fnOk = Boolean(fn) && /^[\p{L}\s'-]+$/u.test(fn);
      const lnOk = Boolean(ln) && /^[\p{L}\s'-]+$/u.test(ln);
      const emOk = Boolean(em) && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em);
      const phOk = /^\+370 6\d{2} \d{5}$/.test(ph);
      const adOk = Boolean(ad);
      const rtOk = ratingPairs.every(({ inputId }) => {
        const n = Number(document.getElementById(inputId)?.value);
        return Number.isInteger(n) && n >= 1 && n <= 10;
      });

      return fnOk && lnOk && emOk && phOk && adOk && rtOk;
    };

    const syncSubmitButton = () => {
      if (!submitBtn) return;
      const valid = validateAllSilent();
      submitBtn.disabled = !valid;
      submitBtn.classList.toggle("is-disabled-state", !valid);
    };

    // Real-time listeners
    firstNameInput?.addEventListener("input", () => {
      validateFirstName();
      syncSubmitButton();
    });

    lastNameInput?.addEventListener("input", () => {
      validateLastName();
      syncSubmitButton();
    });

    emailInput?.addEventListener("input", () => {
      validateEmail();
      syncSubmitButton();
    });

    phoneInput?.addEventListener("input", () => {
      phoneInput.value = formatLithuanianPhone(phoneInput.value);
      validatePhone();
      syncSubmitButton();
    });

    addressInput?.addEventListener("input", () => {
      validateAddress();
      syncSubmitButton();
    });

    ratingPairs.forEach(({ inputId }) => {
      const slider = document.getElementById(inputId);
      slider?.addEventListener("input", () => {
        validateRatings();
        syncSubmitButton();
      });
    });

    // Initialize state
    validateRatings();
    syncSubmitButton();

    // Form submit handler
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const isValid =
        validateFirstName() &
        validateLastName() &
        validateEmail() &
        validatePhone() &
        validateAddress() &
        validateRatings();

      syncSubmitButton();
      if (!isValid) return;

      const firstName = firstNameInput.value.trim();
      const lastName = lastNameInput.value.trim();
      const email = emailInput.value.trim();
      const phone = phoneInput.value.trim();
      const address = addressInput.value.trim();

      const ratingClarity = Number(document.getElementById("rating-clarity").value);
      const ratingSkills = Number(document.getElementById("rating-skills").value);
      const ratingDesign = Number(document.getElementById("rating-design").value);
      const averageRating = Number(((ratingClarity + ratingSkills + ratingDesign) / 3).toFixed(1));

      const formSubmission = {
        firstName,
        lastName,
        email,
        phone,
        address,
        ratings: {
          portfolioClarity: ratingClarity,
          aiTechRelevance: ratingSkills,
          visualDesign: ratingDesign
        },
        averageRating
      };

      console.log("Form Submission Data:", formSubmission);

      if (resultBox) {
        resultBox.style.display = "block";
        resultBox.innerHTML = `
          <div class="lab11-result-lines">
            <p class="lab11-avg-line"><strong>${escapeHtml(firstName)} ${escapeHtml(lastName)}: ${averageRating}</strong></p>
            <hr class="lab11-divider">
            <p>First name: ${escapeHtml(firstName)}</p>
            <p>Last name: ${escapeHtml(lastName)}</p>
            <p>Email: ${escapeHtml(email)}</p>
            <p>Phone number: ${escapeHtml(phone)}</p>
            <p>Address: ${escapeHtml(address)}</p>
            <p>Portfolio clarity rating: ${ratingClarity}/10</p>
            <p>AI / Tech relevance rating: ${ratingSkills}/10</p>
            <p>Visual design rating: ${ratingDesign}/10</p>
          </div>
        `;
      }
    });

    // Clear button handler (Complementary Task 3)
    clearBtn?.addEventListener("click", () => {
      contactForm.reset();

      ratingPairs.forEach(({ inputId, outputId, defaultVal }) => {
        const input = document.getElementById(inputId);
        const output = document.getElementById(outputId);
        if (input) input.value = defaultVal;
        if (output) output.textContent = defaultVal;
      });

      [firstNameInput, lastNameInput, emailInput, phoneInput, addressInput].forEach((inp) => {
        inp?.classList.remove("is-invalid-field");
      });
      ratingPairs.forEach(({ inputId, errorId }) => {
        document.getElementById(inputId)?.classList.remove("is-invalid-field");
        const err = document.getElementById(errorId);
        if (err) {
          err.textContent = "";
          err.classList.remove("is-visible");
        }
      });
      document.querySelectorAll(".field-error").forEach((el) => {
        el.textContent = "";
        el.classList.remove("is-visible");
      });

      if (resultBox) {
        resultBox.innerHTML = "";
        resultBox.style.display = "none";
      }

      syncSubmitButton();
    });
  }

  // Services section water ripple effect
  const servicesSection = document.querySelector("#services, .services.section");
  const splashLayer = servicesSection?.querySelector(".water-splash-layer");

  if (servicesSection && splashLayer) {
    servicesSection.addEventListener("click", (event) => {
      const rect = servicesSection.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const waveGroup = document.createElement("div");
      waveGroup.className = "water-wave-group";
      waveGroup.style.left = `${x}px`;
      waveGroup.style.top = `${y}px`;

      const ringCount = 4;
      for (let i = 0; i < ringCount; i++) {
        const ring = document.createElement("span");
        ring.className = "water-ring";
        waveGroup.appendChild(ring);
      }

      splashLayer.appendChild(waveGroup);

      setTimeout(() => {
        waveGroup.remove();
      }, 2700);
    });
  }
  

  loadSkillProgressState();
  renderSkillCardsAndModule();

});

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}



// Dynamic User Progress Module
const skillsData = [
  { id: "skill-1", name: "Reinforcement Learning", status: "Planned", xp: 70 },
  { id: "skill-2", name: "ML & Docker Deployment", status: "Planned", xp: 80 },
  { id: "skill-3", name: "Transformer & LLM Fine-Tuning", status: "Planned", xp: 60 },
  { id: "skill-4", name: "Deep Neural Networks", status: "In Progress", xp: 50 },
  { id: "skill-5", name: "C++", status: "In Progress", xp: 50 },
  { id: "skill-6", name: "Computer Vision & OpenCV", status: "In Progress", xp: 40 },
  { id: "skill-7", name: "Python & OOP", status: "Completed", xp: 30 },
  { id: "skill-8", name: "MATLAB & Matrix Analysis", status: "Completed", xp: 40 }
];

const SKILL_STATUSES = ["Planned", "In Progress", "Completed"];

function getKanbanColumnParts(status) {
  const slug = status.toLowerCase().replace(/\s+/g, "-");
  const column =
    document.querySelector(`.kanban-column[data-status="${slug}"]`) ||
    document.querySelector(`[data-status="${status}"]`) ||
    document.querySelector(`[data-status="${slug}"]`);

  const cardsContainer =
    column?.querySelector(".kanban-cards") ||
    column ||
    document.getElementById(
      slug === "planned"
        ? "kanban-planned"
        : slug === "in-progress"
        ? "kanban-in-progress"
        : "kanban-completed"
    );

  const countBadge = column?.querySelector(".column-count") || null;

  return { cardsContainer, countBadge };
}

function calculateProgressMetrics(skills) {
  const boardTotalXP = skills.reduce((sum, skill) => sum + Number(skill.xp || 0), 0);
  const completedXP = skills
    .filter((skill) => skill.status === "Completed")
    .reduce((sum, skill) => sum + Number(skill.xp || 0), 0);

  let level = 1;
  let rank = "Beginner";
  let tierLabel = "0–49 XP Tier";
  let minXP = 0;
  let maxXP = 50; // Level 1 covers 0-49 XP; 50 XP starts Level 2
  let nextLevelLabel = "Level 2 — Trainee";
  let nextSubtext = "Next: Trainee (50+ XP)";
  let isMaxLevel = false;

  if (completedXP >= 300) {
    level = 4;
    rank = "Professional";
    tierLabel = "≥300 XP Tier";
    minXP = 300;
    maxXP = 300;
    nextLevelLabel = "Max Level Reached (Level 4 — Professional)";
    nextSubtext = "Max Rank Achieved (300+ XP)";
    isMaxLevel = true;
  } else if (completedXP >= 150) {
    level = 3;
    rank = "Specialist";
    tierLabel = "150–299 XP Tier";
    minXP = 150;
    maxXP = 300;
    nextLevelLabel = "Level 4 — Professional";
    nextSubtext = "Next: Professional (300+ XP)";
  } else if (completedXP >= 50) {
    level = 2;
    rank = "Trainee";
    tierLabel = "50–149 XP Tier";
    minXP = 50;
    maxXP = 150;
    nextLevelLabel = "Level 3 — Specialist";
    nextSubtext = "Next: Specialist (150+ XP)";
  }

  const progressPercent = isMaxLevel
    ? 100
    : Math.max(0, Math.min(100, Math.round(((completedXP - minXP) / (maxXP - minXP)) * 100)));

  const xpToNext = isMaxLevel ? 0 : Math.max(0, maxXP - completedXP);
  const totalSkills = skills.length;
  const completedSkills = skills.filter((skill) => skill.status === "Completed").length;
  const completedPercent = totalSkills > 0 ? Math.round((completedSkills / totalSkills) * 100) : 0;

  return {
    boardTotalXP,
    completedXP,
    level,
    rank,
    tierLabel,
    minXP,
    maxXP,
    nextLevelLabel,
    nextSubtext,
    xpToNext,
    isMaxLevel,
    progressPercent,
    totalSkills,
    completedSkills,
    completedPercent
  };
}

function updateProgressModuleUI(metrics) {
  // 1. XP, Level, Rank cards
  const xpEl = document.getElementById("total-xp");
  const levelEl = document.getElementById("current-level");
  const rankEl = document.getElementById("current-rank");

  if (xpEl) xpEl.innerHTML = `${metrics.completedXP} <small>XP</small>`;
  if (levelEl) levelEl.textContent = `Level ${metrics.level}`;
  if (rankEl) rankEl.textContent = metrics.rank;

  const statBoxes = document.querySelectorAll(".progress-stats-panel .stat-box");
  if (statBoxes[0]) {
    const sub = statBoxes[0].querySelector(".stat-subtext");
    if (sub) sub.textContent = `Board Total: ${metrics.boardTotalXP} XP`;
  }
  if (statBoxes[1]) {
    const sub = statBoxes[1].querySelector(".stat-subtext");
    if (sub) sub.textContent = metrics.tierLabel;
  }
  if (statBoxes[2]) {
    const sub = statBoxes[2].querySelector(".stat-subtext");
    if (sub) sub.textContent = metrics.nextSubtext;
  }

  // 2. Progress bar & labels
  const progressTitle = document.querySelector(".xp-progress-title");
  const progressMeta = document.querySelector(".xp-progress-meta");
  const progressTrack = document.querySelector(".xp-progress-track");
  const progressFill = document.querySelector(".xp-progress-fill");
  const progressLabels = document.querySelectorAll(".xp-progress-labels span");

  if (progressTitle) {
    progressTitle.textContent = metrics.isMaxLevel
      ? `Progress to Next Level (${metrics.nextLevelLabel})`
      : `Progress to Next Level (${metrics.nextLevelLabel})`;
  }

  if (progressMeta) {
    progressMeta.textContent = metrics.isMaxLevel
      ? `${metrics.completedXP} XP (${metrics.progressPercent}% — Max Level)`
      : `${metrics.completedXP} / ${metrics.maxXP} XP (${metrics.progressPercent}% towards next tier)`;
  }

  if (progressTrack) {
    progressTrack.setAttribute("aria-valuenow", String(metrics.progressPercent));
  }

  if (progressFill) {
    progressFill.style.width = `${metrics.progressPercent}%`;
  }

  if (progressLabels[0]) {
    progressLabels[0].textContent = `Current: ${metrics.completedXP} XP (Level ${metrics.level})`;
  }
  if (progressLabels[1]) {
    progressLabels[1].textContent = metrics.isMaxLevel
      ? "Max Level Reached"
      : `Remaining in Tier: ${metrics.xpToNext} XP`;
  }

  // Skill progress statistics cards
  const totalSkillsEl = document.getElementById("total-skills-count");
  const completedSkillsEl = document.getElementById("completed-skills-count");
  const completedPercentEl = document.getElementById("completed-skills-percent");

  if (totalSkillsEl) totalSkillsEl.textContent = String(metrics.totalSkills);
  if (completedSkillsEl) completedSkillsEl.textContent = String(metrics.completedSkills);
  if (completedPercentEl) completedPercentEl.textContent = `${metrics.completedPercent}%`;
}

function getStatusBadgeClass(status) {
  if (status === "Completed") return "status-completed";
  if (status === "In Progress") return "status-progress";
  return "status-planned";
}

function getColumnFromElement(el) {
  const col = el?.closest?.(".kanban-column");
  if (!col) return null;
  const slug = col.getAttribute("data-status");
  if (slug === "planned") return "Planned";
  if (slug === "in-progress") return "In Progress";
  if (slug === "completed") return "Completed";
  return null;
}

function renderSkillCardsAndModule() {
  const columnParts = {
    Planned: getKanbanColumnParts("Planned"),
    "In Progress": getKanbanColumnParts("In Progress"),
    Completed: getKanbanColumnParts("Completed")
  };

  const counts = {
    Planned: 0,
    "In Progress": 0,
    Completed: 0
  };

  Object.values(columnParts).forEach(({ cardsContainer }) => {
    if (cardsContainer) cardsContainer.innerHTML = "";
  });

  let draggedSkillId = null;

  skillsData.forEach((skill) => {
    const part = columnParts[skill.status];
    if (!part?.cardsContainer) return;

    counts[skill.status] += 1;

    const card = document.createElement("div");
    card.className = "skill-card lab12-draggable-card";
    card.draggable = true;
    card.dataset.skillId = skill.id;

    card.innerHTML = `
      <div class="skill-card-top">
        <span class="skill-status ${getStatusBadgeClass(skill.status)}">${escapeHtml(skill.status)}</span>
        <span class="skill-xp">${Number(skill.xp)} XP</span>
      </div>
      <h4 class="skill-name">${escapeHtml(skill.name)}</h4>
    `;

    card.addEventListener("dragstart", (event) => {
      draggedSkillId = skill.id;
      card.classList.add("is-dragging");
      if (event.dataTransfer) {
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", skill.id);
      }
    });

    card.addEventListener("dragend", () => {
      draggedSkillId = null;
      card.classList.remove("is-dragging");
      document.querySelectorAll(".kanban-column.drag-over").forEach((col) => {
        col.classList.remove("drag-over");
      });
    });

    part.cardsContainer.appendChild(card);
  });

  document.querySelectorAll(".kanban-column").forEach((column) => {
    column.addEventListener("dragover", (event) => {
      event.preventDefault();
      if (event.dataTransfer) {
        event.dataTransfer.dropEffect = "move";
      }
      column.classList.add("drag-over");
    });

    column.addEventListener("dragleave", (event) => {
      if (!column.contains(event.relatedTarget)) {
        column.classList.remove("drag-over");
      }
    });

    column.addEventListener("drop", (event) => {
      event.preventDefault();
      column.classList.remove("drag-over");

      const newStatus = getColumnFromElement(column);
      const skillId = event.dataTransfer?.getData("text/plain") || draggedSkillId;
      if (!newStatus || !skillId) return;

      const targetSkill = skillsData.find((item) => item.id === skillId);
      if (targetSkill && targetSkill.status !== newStatus) {
        targetSkill.status = newStatus;
        saveSkillProgressState();
        renderSkillCardsAndModule();
      }
    });
  });

  SKILL_STATUSES.forEach((st) => {
    const badge = columnParts[st]?.countBadge;
    if (badge) {
      const n = counts[st];
      badge.textContent = `${n} ${n === 1 ? "Skill" : "Skills"}`;
    }
  });

  const metrics = calculateProgressMetrics(skillsData);
  updateProgressModuleUI(metrics);
}

const SKILL_STORAGE_KEY = "folioone_lab12_skill_board_v1";

function saveSkillProgressState() {
  try {
    const payload = skillsData.map(({ id, status }) => ({ id, status }));
    localStorage.setItem(SKILL_STORAGE_KEY, JSON.stringify(payload));
  } catch (err) {
    // Ignore storage quota or privacy-mode errors so UI rendering never breaks
  }
}

function loadSkillProgressState() {
  try {
    const raw = localStorage.getItem(SKILL_STORAGE_KEY);
    if (!raw) return;

    const savedItems = JSON.parse(raw);
    if (!Array.isArray(savedItems)) return;

    const statusById = new Map(
      savedItems
        .filter(
          (item) =>
            item &&
            typeof item.id === "string" &&
            SKILL_STATUSES.includes(item.status)
        )
        .map((item) => [item.id, item.status])
    );

    skillsData.forEach((skill) => {
      if (statusById.has(skill.id)) {
        skill.status = statusById.get(skill.id);
      }
    });
  } catch (err) {
    // If stored JSON is corrupted, keep the initial skillsData states
  }
}