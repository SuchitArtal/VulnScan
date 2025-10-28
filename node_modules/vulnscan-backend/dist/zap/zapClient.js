"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.spider = spider;
exports.activeScan = activeScan;
exports.fetchAlerts = fetchAlerts;
exports.normalizeZapAlerts = normalizeZapAlerts;
const axios_1 = __importDefault(require("axios"));
const ZAP_API_URL = process.env.ZAP_API || process.env.ZAP_URL || 'http://localhost:8080';
const ZAP_API_KEY = process.env.ZAP_API_KEY || '';
function withKey(params) {
    return { apikey: ZAP_API_KEY || undefined, ...params };
}
async function spider(url) {
    const { data } = await axios_1.default.get(`${ZAP_API_URL}/JSON/spider/action/scan/`, {
        params: withKey({ url }),
    });
    const scanId = data.scan;
    // Poll status
    let status = '0';
    while (status !== '100') {
        const res = await axios_1.default.get(`${ZAP_API_URL}/JSON/spider/view/status/`, { params: withKey({ scanId }) });
        status = res.data.status;
        await new Promise((r) => setTimeout(r, 1000));
    }
}
async function activeScan(url) {
    const { data } = await axios_1.default.get(`${ZAP_API_URL}/JSON/ascan/action/scan/`, {
        params: withKey({ url }),
    });
    const scanId = data.scan;
    let status = '0';
    while (status !== '100') {
        const res = await axios_1.default.get(`${ZAP_API_URL}/JSON/ascan/view/status/`, { params: withKey({ scanId }) });
        status = res.data.status;
        await new Promise((r) => setTimeout(r, 1500));
    }
}
async function fetchAlerts(baseurl) {
    const { data } = await axios_1.default.get(`${ZAP_API_URL}/JSON/alert/view/alerts/`, {
        params: withKey({ baseurl }),
    });
    return data.alerts || [];
}
function normalizeZapAlerts(alerts) {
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
