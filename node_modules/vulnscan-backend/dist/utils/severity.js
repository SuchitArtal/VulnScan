"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mapSeverity = mapSeverity;
function mapSeverity(risk) {
    const map = {
        High: "Critical",
        Medium: "High",
        Low: "Medium",
        Informational: "Low",
    };
    return map[risk] ?? "Low";
}
