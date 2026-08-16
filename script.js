const menuButton = document.getElementById("menuButton"); const mainNav = document.getElementById("mainNav"); const waitlistForm = document.getElementById("waitlistForm"); const emailInput = document.getElementById("email"); const formMessage = document.getElementById("formMessage"); const frame = document.getElementById("mailerliteFrame"); const year = document.getElementById("currentYear"); let submitted = false; let timer; if (year) year.textContent = new Date().getFullYear(); if (menuButton && mainNav) { menuButton.addEventListener("click", () => { const open = mainNav.classList.toggle("open"); menuButton.setAttribute("aria-expanded", String(open)); menuButton.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu") }); mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => { mainNav.classList.remove("open"); menuButton.setAttribute("aria-expanded", "false") })) } function showMessage(message, type, duration = 0) { if (!formMessage) return; clearTimeout(timer); formMessage.textContent = message; formMessage.className = `form-message ${type}`; if (duration) timer = setTimeout(() => { formMessage.textContent = ""; formMessage.className = "form-message" }, duration) } if (emailInput) emailInput.addEventListener("input", () => showMessage("", "")); if (waitlistForm) { waitlistForm.addEventListener("submit", event => { const email = emailInput.value.trim().toLowerCase(); if (!email || !emailInput.checkValidity()) { event.preventDefault(); showMessage("Please enter a valid email address.", "error", 5000); emailInput.focus(); return } if (!document.getElementById("waitlistConsent").checked) { event.preventDefault(); showMessage("Please agree to receive updates before joining.", "error", 5000); return } submitted = true; const button = waitlistForm.querySelector("button[type='submit']"); button.disabled = true; button.textContent = "Joining…"; showMessage("", " ") }) } if (frame) frame.addEventListener("load", () => { if (!submitted) return; submitted = false; showMessage("Check your inbox! Please confirm your email to complete your subscription.", "success", 8000); waitlistForm.reset(); const button = waitlistForm.querySelector("button[type='submit']"); button.disabled = false; button.textContent = "Join the Waitlist" });
// Homepage learning progress
// Homepage learning progress
(() => {
  const fundamentalsStorageKey =
    "qapathlab-qa-fundamentals-complete";

  const manualStorageKey =
    "qapathlab-manual-testing-complete";

  const progressText =
    document.getElementById(
      "homepageProgressText"
    );

  const progressBar =
    document.getElementById(
      "homepageProgressBar"
    );

  const progressTrack =
    document.getElementById(
      "homepageProgressTrack"
    );

  const fundamentalsTrack =
    document.getElementById(
      "qaFundamentalsTrack"
    );

  const fundamentalsIcon =
    document.getElementById(
      "qaFundamentalsIcon"
    );

  const manualTrack =
    document.getElementById(
      "manualTestingTrack"
    );

  const manualIcon =
    document.getElementById(
      "manualTestingIcon"
    );

  if (
    !progressText ||
    !progressBar ||
    !progressTrack
  ) {
    return;
  }

  function updateTrack(
    track,
    icon,
    completed,
    number
  ) {
    if (!track || !icon) {
      return;
    }

    if (completed) {
      track.classList.add("done");
      icon.textContent = "✓";
    } else {
      track.classList.remove("done");
      icon.textContent = number;
    }
  }

  function updateHomepageProgress() {
    const fundamentalsCompleted =
      localStorage.getItem(
        fundamentalsStorageKey
      ) === "true";

    const manualCompleted =
      localStorage.getItem(
        manualStorageKey
      ) === "true";

    let progress = 0;

    if (fundamentalsCompleted) {
      progress += 20;
    }

    if (manualCompleted) {
      progress += 20;
    }

    progressText.textContent =
      `${progress}%`;

    progressBar.style.width =
      `${progress}%`;

    progressTrack.setAttribute(
      "aria-valuenow",
      String(progress)
    );

    updateTrack(
      fundamentalsTrack,
      fundamentalsIcon,
      fundamentalsCompleted,
      "01"
    );

    updateTrack(
      manualTrack,
      manualIcon,
      manualCompleted,
      "02"
    );
  }

  updateHomepageProgress();

  window.addEventListener(
    "pageshow",
    updateHomepageProgress
  );

  window.addEventListener(
    "focus",
    updateHomepageProgress
  );

  window.addEventListener(
    "storage",
    updateHomepageProgress
  );
})();