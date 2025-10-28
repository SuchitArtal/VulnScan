"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.printSummary = printSummary;
exports.printReport = printReport;
exports.printError = printError;
const chalk_1 = __importDefault(require("chalk"));
function printSummary(results) {
    if (!Array.isArray(results))
        return;
    console.log(chalk_1.default.bold('Scan Summary:'));
    for (const r of results) {
        const color = r.severity === 'Critical' ? chalk_1.default.red : r.severity === 'High' ? chalk_1.default.yellow : r.severity === 'Medium' ? chalk_1.default.blue : chalk_1.default.green;
        console.log(color(`${r.severity}: ${r.description}`));
    }
}
function printReport(report) {
    console.log(chalk_1.default.bold('Detailed Report:'));
    console.log(JSON.stringify(report, null, 2));
}
function printError(message) {
    console.error(chalk_1.default.red(`Error: ${message}`));
}
//# sourceMappingURL=output.js.map