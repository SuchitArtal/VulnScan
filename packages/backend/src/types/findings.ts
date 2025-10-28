export interface Finding {
    id: string;
    type: string;
    description: string;
    severity: "Critical" | "High" | "Medium" | "Low";
    remediation: string;
    references: string[];
    timestamp: string;
}

export interface LightweightFinding extends Finding {
    source: "lightweight";
}

export interface ZAPFinding extends Finding {
    zapId: string;
    risk: string;
    confidence: string;
}

export type Severity = Finding['severity'];