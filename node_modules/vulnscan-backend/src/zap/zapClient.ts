import axios from 'axios';

const ZAP_API_URL = process.env.ZAP_API || process.env.ZAP_URL || 'http://localhost:8080';
const ZAP_API_KEY = process.env.ZAP_API_KEY || '';

const http = axios.create({ baseURL: ZAP_API_URL, timeout: 120000 });

function withKey(params: Record<string, string | number | boolean | undefined>) {
  return { apikey: ZAP_API_KEY || undefined, ...params };
}

export async function spider(url: string, opts?: { maxChildren?: number; recurse?: boolean; subtreeOnly?: boolean }) {
  const { data } = await http.get(`/JSON/spider/action/scan/`, {
    params: withKey({
      url,
      maxChildren: opts?.maxChildren ?? 0,
      recurse: opts?.recurse ?? true,
      subtreeOnly: opts?.subtreeOnly ?? false,
    }),
  });
  const scanId = String(data.scan ?? '0');
  await pollSpiderStatus(scanId);
}

async function pollSpiderStatus(scanId: string) {
  let status = '0';
  while (status !== '100') {
  const res = await http.get(`/JSON/spider/view/status/`, { params: withKey({ scanId }) });
    status = String(res.data.status ?? '0');
    await delay(1000);
  }
}

export async function activeScan(url: string, opts?: { recurse?: boolean; inScopeOnly?: boolean; scanPolicyName?: string; method?: string; postData?: string }) {
  const { data } = await http.get(`/JSON/ascan/action/scan/`, {
    params: withKey({
      url,
      recurse: opts?.recurse ?? true,
      inScopeOnly: opts?.inScopeOnly ?? false,
      scanPolicyName: opts?.scanPolicyName,
      method: opts?.method,
      postData: opts?.postData,
    }),
  });
  const scanId = String(data.scan ?? '0');
  await pollActiveStatus(scanId);
}

async function pollActiveStatus(scanId: string) {
  let status = '0';
  while (status !== '100') {
  const res = await http.get(`/JSON/ascan/view/status/`, { params: withKey({ scanId }) });
    status = String(res.data.status ?? '0');
    await delay(1500);
  }
}

export async function waitForPassiveScanComplete() {
  // Wait until passive scanner queue is empty
  // API: /JSON/pscan/view/recordsToScan/
  let remaining = 1;
  while (remaining > 0) {
  const { data } = await http.get(`/JSON/pscan/view/recordsToScan/`, { params: withKey({}) });
    remaining = Number(data.recordsToScan ?? 0);
    if (remaining <= 0) break;
    await delay(1000);
  }
}

export async function fetchAlerts(baseurl: string) {
  const { data } = await http.get(`/JSON/alert/view/alerts/`, {
    params: withKey({ baseurl }),
  });
  return data.alerts || [];
}

export function normalizeZapAlerts(alerts: any[]) {
  return alerts.map((a) => ({
    pluginId: a.pluginId,
    name: a.alert,
    description: a.description,
    risk: a.risk,
    confidence: a.confidence,
    reference: a.reference,
    solution: a.solution,
  }));
}

function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}