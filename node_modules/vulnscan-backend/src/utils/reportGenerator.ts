import { Finding } from '../types/findings';

export function mergeFindings(a: Finding[], b: Finding[]): Finding[] {
    const map = new Map<string, Finding>();
    [...a, ...b].forEach((f) => {
        const existing = map.get(f.id);
        if (!existing) map.set(f.id, f);
        else map.set(f.id, higherSeverity(existing, f));
    });
    return Array.from(map.values());
}

function higherSeverity(a: Finding, b: Finding): Finding {
    const rank: Record<Finding['severity'], number> = { Low: 1, Medium: 2, High: 3, Critical: 4 };
    return rank[a.severity] >= rank[b.severity] ? a : b;
}

export function buildReport(url: string, findings: Finding[]) {
    return {
        url,
        generatedAt: new Date().toISOString(),
        findings,
        totals: findings.reduce(
            (acc, f) => {
                acc[f.severity] += 1;
                return acc;
            },
            { Low: 0, Medium: 0, High: 0, Critical: 0 } as Record<Finding['severity'], number>
        ),
    };
}