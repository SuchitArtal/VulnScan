"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mergeFindings = mergeFindings;
exports.buildReport = buildReport;
function mergeFindings(a, b) {
    const map = new Map();
    [...a, ...b].forEach((f) => {
        const existing = map.get(f.id);
        if (!existing)
            map.set(f.id, f);
        else
            map.set(f.id, higherSeverity(existing, f));
    });
    return Array.from(map.values());
}
function higherSeverity(a, b) {
    const rank = { Low: 1, Medium: 2, High: 3, Critical: 4 };
    return rank[a.severity] >= rank[b.severity] ? a : b;
}
function buildReport(url, findings) {
    return {
        url,
        generatedAt: new Date().toISOString(),
        findings,
        totals: findings.reduce((acc, f) => {
            acc[f.severity] += 1;
            return acc;
        }, { Low: 0, Medium: 0, High: 0, Critical: 0 }),
    };
}
