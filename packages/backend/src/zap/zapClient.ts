import axios from 'axios';

const ZAP_API_URL = process.env.ZAP_API || process.env.ZAP_URL || 'http://localhost:8080';
const ZAP_API_KEY = process.env.ZAP_API_KEY || '';

function withKey(params: Record<string, string | number | undefined>) {
  return { apikey: ZAP_API_KEY || undefined, ...params };
}

export async function spider(url: string) {
  const { data } = await axios.get(`${ZAP_API_URL}/JSON/spider/action/scan/`, {
    params: withKey({ url }),
  });
  const scanId = data.scan as string;
  // Poll status
  let status = '0';
  while (status !== '100') {
    const res = await axios.get(`${ZAP_API_URL}/JSON/spider/view/status/`, { params: withKey({ scanId }) });
    status = res.data.status;
    await new Promise((r) => setTimeout(r, 1000));
  }
}

export async function activeScan(url: string) {
  const { data } = await axios.get(`${ZAP_API_URL}/JSON/ascan/action/scan/`, {
    params: withKey({ url }),
  });
  const scanId = data.scan as string;
  let status = '0';
  while (status !== '100') {
    const res = await axios.get(`${ZAP_API_URL}/JSON/ascan/view/status/`, { params: withKey({ scanId }) });
    status = res.data.status;
    await new Promise((r) => setTimeout(r, 1500));
  }
}

export async function fetchAlerts(baseurl: string) {
  const { data } = await axios.get(`${ZAP_API_URL}/JSON/alert/view/alerts/`, {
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