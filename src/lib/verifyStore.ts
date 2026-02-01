export type VerifiedCertificate = {
    certId: string;
    fullName: string;
    dateISO: string; // YYYY-MM-DD
    courseTitleDE: string;
    courseTitleEN: string;
  };
  
  const KEY = "bbf_verify_store_v1";
  
  function loadAll(): Record<string, VerifiedCertificate> {
    if (typeof window === "undefined") return {};
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw) as Record<string, VerifiedCertificate>;
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }
  
  function saveAll(map: Record<string, VerifiedCertificate>) {
    if (typeof window === "undefined") return;
    localStorage.setItem(KEY, JSON.stringify(map));
  }
  
  export function upsertVerified(cert: VerifiedCertificate) {
    const map = loadAll();
    map[cert.certId] = cert;
    saveAll(map);
  }
  
  export function getVerified(certId: string): VerifiedCertificate | null {
    const map = loadAll();
    return map[certId] ?? null;
  }
  