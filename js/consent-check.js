(function () {
  const consentKey = "userConsent";
  const consentGiven = localStorage.getItem(consentKey) === "true";

  const isConsentPage =
    window.location.pathname.includes("consent-gate.html") ||
    window.location.pathname.includes("blockchain-consent.html");

  if (!consentGiven && !isConsentPage) {
    window.location.href = "consent-gate.html";
  }
})();