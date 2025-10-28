"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = exposedFilesCheck;
const axios_1 = __importDefault(require("axios"));
const candidates = [
    'robots.txt',
    '.env',
    '.env.local',
    '.git/config',
    'backup.zip',
    'backup.tar.gz',
    'config.php',
    'config.yaml',
    'wp-config.php',
];
async function exposedFilesCheck(baseUrl) {
    const results = [];
    for (const p of candidates) {
        const url = new URL(p, baseUrl).toString();
        try {
            const res = await axios_1.default.get(url, { validateStatus: () => true, maxRedirects: 3, timeout: 5000 });
            if (res.status === 200 && (res.headers['content-length'] ? Number(res.headers['content-length']) > 0 : true)) {
                results.push({
                    id: `exposed:${p}`,
                    type: 'Exposed File',
                    description: `Accessible file: ${url}`,
                    severity: p.startsWith('.env') || p.includes('config') ? 'High' : 'Medium',
                    remediation: 'Restrict access to sensitive files or remove them from web root.',
                    references: ['https://owasp.org/www-project-top-ten/2017/A3_2017-Sensitive_Data_Exposure'],
                    timestamp: new Date().toISOString(),
                });
            }
        }
        catch {
            // ignore network errors per candidate
        }
    }
    return results;
}
