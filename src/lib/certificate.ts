export type CertificateData = {
    fullName: string;
    certId: string;
    dateISO: string; // YYYY-MM-DD
  };
  
  const KEY = "bbf_certificate_v1";
  
  function todayISO(): string {
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  }
  
  export function loadCertificate(): CertificateData | null {
    if (typeof window === "undefined") return null;
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as CertificateData;
      if (!parsed?.fullName || !parsed?.certId || !parsed?.dateISO) return null;
      return parsed;
    } catch {
      return null;
    }
  }
  
  export function saveCertificate(data: CertificateData) {
    if (typeof window === "undefined") return;
    localStorage.setItem(KEY, JSON.stringify(data));
  }
  
  export function ensureCertificate(fullName: string): CertificateData {
    const existing = loadCertificate();
    if (existing && existing.fullName === fullName) return existing;
  
    // simple, unique-ish ID (kein echtes UUID nötig)
    const certId =
      "MCN-" +
      Math.random().toString(36).slice(2, 6).toUpperCase() +
      "-" +
      Math.random().toString(36).slice(2, 10).toUpperCase();
  
    const data: CertificateData = {
      fullName,
      certId,
      dateISO: todayISO(),
    };
  
    saveCertificate(data);
    return data;
  }
  