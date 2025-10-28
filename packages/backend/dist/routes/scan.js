"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const headersCheck_1 = require("../scanner/headersCheck");
const exposedFilesCheck_1 = __importDefault(require("../scanner/exposedFilesCheck"));
const zapClient_1 = require("../zap/zapClient");
const severity_1 = require("../utils/severity");
const router = (0, express_1.Router)();
router.post('/light', async (req, res) => {
    const { url } = req.body;
    if (!url)
        return res.status(400).json({ error: 'url is required' });
    try {
        const headerResults = await (0, headersCheck_1.headersCheck)(url);
        const headerFindings = headerResults
            .filter(h => !h.present)
            .map(h => ({
            id: `header:${h.header}`,
            type: 'Missing Security Header',
            description: `${h.header} not set`,
            severity: h.header.toLowerCase() === 'content-security-policy' ? 'High' : 'Medium',
            remediation: h.recommendation || 'Set the recommended security header.',
            references: ['https://owasp.org/www-project-secure-headers/'],
            timestamp: new Date().toISOString(),
        }));
        const fileFindings = await (0, exposedFilesCheck_1.default)(url);
        const findings = [...headerFindings, ...fileFindings];
        return res.json({ type: 'light', url, findings, generatedAt: new Date().toISOString() });
    }
    catch (error) {
        return res.status(500).json({ error: 'An error occurred during the lightweight scan.' });
    }
});
router.post('/deep', async (req, res) => {
    const { url } = req.body;
    if (!url)
        return res.status(400).json({ error: 'url is required' });
    try {
        await (0, zapClient_1.spider)(url);
        await (0, zapClient_1.activeScan)(url);
        const alerts = await (0, zapClient_1.fetchAlerts)(url);
        const zapFindings = (0, zapClient_1.normalizeZapAlerts)(alerts).map(a => ({
            id: `${a.pluginId}:${a.name}`,
            type: a.name,
            description: a.description || a.name,
            severity: (0, severity_1.mapSeverity)(a.risk),
            remediation: a.solution || 'See references for remediation guidance.',
            references: (a.reference ? [a.reference] : []).filter(Boolean),
            timestamp: new Date().toISOString(),
        }));
        return res.json({ type: 'deep', url, findings: zapFindings, generatedAt: new Date().toISOString() });
    }
    catch (error) {
        return res.status(500).json({ error: 'An error occurred during the deep scan.' });
    }
});
exports.default = router;
