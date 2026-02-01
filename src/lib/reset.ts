const PROGRESS_KEY = "bbf_progress_v1";
const CERT_KEY = "bbf_certificate_v1";
const LANG_KEY = "lang"; // falls du Sprache speicherst

export function resetProgressOnly() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(PROGRESS_KEY);
  window.dispatchEvent(new Event("bbf_progress_changed"));
}

export function resetProgressAndCertificate() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(PROGRESS_KEY);
  localStorage.removeItem(CERT_KEY);
  window.dispatchEvent(new Event("bbf_progress_changed"));
}

/**
 * Optional: kompletter App-Reset (inkl Sprache).
 * Nur benutzen, wenn du wirklich alles wipe willst.
 */
export function resetAllLocal() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(PROGRESS_KEY);
  localStorage.removeItem(CERT_KEY);
  localStorage.removeItem(LANG_KEY);
  window.dispatchEvent(new Event("bbf_progress_changed"));
}
