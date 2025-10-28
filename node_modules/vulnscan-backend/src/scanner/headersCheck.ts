import axios from 'axios';

export interface SecurityHeaderCheckResult {
  header: string;
  present: boolean;
  recommendation?: string;
}

export async function headersCheck(url: string): Promise<SecurityHeaderCheckResult[]> {
  const headersWanted: Array<{ header: string; recommendation: string }> = [
    { header: 'content-security-policy', recommendation: 'Implement a CSP to mitigate XSS.' },
    { header: 'x-frame-options', recommendation: 'Use DENY or SAMEORIGIN to prevent clickjacking.' },
    { header: 'strict-transport-security', recommendation: 'Enable HSTS for HTTPS-only.' },
    { header: 'referrer-policy', recommendation: 'Set a strict referrer policy.' },
    { header: 'x-content-type-options', recommendation: 'Use nosniff to prevent MIME sniffing.' },
  ];

  let resHeaders: Record<string, string> = {};
  try {
    const res = await axios.head(url, { maxRedirects: 3, validateStatus: () => true });
    const h = (res.headers as any);
    resHeaders = typeof h.toJSON === 'function' ? h.toJSON() : (h as Record<string, string>);
  } catch {
    try {
      const res = await axios.get(url, { maxRedirects: 3, validateStatus: () => true });
      const h = (res.headers as any);
      resHeaders = typeof h.toJSON === 'function' ? h.toJSON() : (h as Record<string, string>);
    } catch {
      resHeaders = {};
    }
  }

  const lower: Record<string, string> = {};
  Object.keys(resHeaders || {}).forEach((k) => {
    const v = (resHeaders as any)[k];
    lower[k.toLowerCase()] = Array.isArray(v) ? v.join(', ') : String(v ?? '');
  });

  return headersWanted.map(({ header, recommendation }) => {
    const present = Boolean(lower[header]);
    return { header, present, recommendation: present ? undefined : recommendation };
  });
}