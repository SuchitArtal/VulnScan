import { Router, Request, Response } from 'express';
import { headersCheck } from '../scanner/headersCheck';
import exposedFilesCheck from '../scanner/exposedFilesCheck';
import { spider, activeScan, fetchAlerts, normalizeZapAlerts, waitForPassiveScanComplete } from '../zap/zapClient';
import { mapSeverity } from '../utils/severity';

const router = Router();

router.post('/light', async (req: Request, res: Response) => {
    const { url } = req.body as { url?: string };
    if (!url) return res.status(400).json({ error: 'url is required' });
        try {
            const headerResults = await headersCheck(url);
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
            const fileFindings = await exposedFilesCheck(url);
            const findings = [...headerFindings, ...fileFindings];
        return res.json({ type: 'light', url, findings, generatedAt: new Date().toISOString() });
    } catch (error) {
        return res.status(500).json({ error: 'An error occurred during the lightweight scan.' });
    }
});

router.post('/deep', async (req: Request, res: Response) => {
    const { url } = req.body as { url?: string };
    if (!url) return res.status(400).json({ error: 'url is required' });
        try {
            await spider(url);
            await waitForPassiveScanComplete();
            await activeScan(url);
            await waitForPassiveScanComplete();
            const alerts = await fetchAlerts(url);
        const zapFindings = normalizeZapAlerts(alerts).map(a => ({
            id: `${a.pluginId}:${a.name}`,
            type: a.name,
            description: a.description || a.name,
            severity: mapSeverity(a.risk),
            remediation: a.solution || 'See references for remediation guidance.',
            references: (a.reference ? [a.reference] : []).filter(Boolean),
            timestamp: new Date().toISOString(),
        }));
        return res.json({ type: 'deep', url, findings: zapFindings, generatedAt: new Date().toISOString() });
        } catch (error: any) {
            const msg = error?.response?.data || error?.message || 'Deep scan failed';
            return res.status(500).json({ error: String(msg) });
    }
});

export default router;