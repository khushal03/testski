/**
 * Zuri Hart — Static Link-in-Bio Bridge Configuration
 * Replace `destinationUrl` with Zuri's exact Fanvue / destination URL before deploying.
 */
const CONFIG = {
  destinationUrl: "https://www.fanvue.com/zurihart",
  consentKey: "zuri_age_ok_until_v1",
  consentHours: 24,
};

(function () {
  const ctaBtn = document.getElementById("cta-btn");
  const modal = document.getElementById("age-modal");
  const confirmBtn = document.getElementById("confirm-age-btn");
  const cancelBtn = document.getElementById("cancel-age-btn");
  const rememberBox = document.getElementById("remember-consent");

  function hasValidConsent() {
    try {
      const until = Number(localStorage.getItem(CONFIG.consentKey) || "0");
      return until > Date.now();
    } catch {
      return false;
    }
  }

  function saveConsent() {
    try {
      const ttlMs = CONFIG.consentHours * 60 * 60 * 1000;
      localStorage.setItem(CONFIG.consentKey, String(Date.now() + ttlMs));
    } catch {
      // Ignore storage errors in private browsing
    }
  }

  function go() {
    window.location.href = CONFIG.destinationUrl;
  }

  function openModal() {
    modal.hidden = false;
    confirmBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    ctaBtn.focus();
  }

  ctaBtn.addEventListener("click", () => {
    if (hasValidConsent()) {
      go();
    } else {
      openModal();
    }
  });

  confirmBtn.addEventListener("click", () => {
    if (rememberBox.checked) {
      saveConsent();
    }
    go();
  });

  cancelBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
})();
