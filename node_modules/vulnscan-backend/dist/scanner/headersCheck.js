"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.headersCheck = headersCheck;
const axios_1 = __importDefault(require("axios"));
async function headersCheck(url) {
    const headersWanted = [
        { header: 'content-security-policy', recommendation: 'Implement a CSP to mitigate XSS.' },
        { header: 'x-frame-options', recommendation: 'Use DENY or SAMEORIGIN to prevent clickjacking.' },
        { header: 'strict-transport-security', recommendation: 'Enable HSTS for HTTPS-only.' },
        { header: 'referrer-policy', recommendation: 'Set a strict referrer policy.' },
        { header: 'x-content-type-options', recommendation: 'Use nosniff to prevent MIME sniffing.' },
    ];
    let resHeaders = {};
    try {
        const res = await axios_1.default.head(url, { maxRedirects: 3, validateStatus: () => true });
        const h = res.headers;
        resHeaders = typeof h.toJSON === 'function' ? h.toJSON() : h;
    }
    catch {
        try {
            const res = await axios_1.default.get(url, { maxRedirects: 3, validateStatus: () => true });
            const h = res.headers;
            resHeaders = typeof h.toJSON === 'function' ? h.toJSON() : h;
        }
        catch {
            resHeaders = {};
        }
    }
    const lower = {};
    Object.keys(resHeaders || {}).forEach((k) => {
        const v = resHeaders[k];
        lower[k.toLowerCase()] = Array.isArray(v) ? v.join(', ') : String(v ?? '');
    });
    return headersWanted.map(({ header, recommendation }) => {
        const present = Boolean(lower[header]);
        return { header, present, recommendation: present ? undefined : recommendation };
    });
}
