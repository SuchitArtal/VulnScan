"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.runScan = runScan;
const axios_1 = __importDefault(require("axios"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const logger_1 = __importDefault(require("../utils/logger"));
const output_1 = require("../utils/output");
async function runScan(url, options) {
    const backend = options.backendUrl || process.env.VULNSCAN_BACKEND || 'http://localhost:4000';
    if (!options.light && !options.deep) {
        logger_1.default.error('Please specify a scan type: --light or --deep');
        process.exitCode = 1;
        return;
    }
    try {
        const endpoint = options.deep ? '/api/scan/deep' : '/api/scan/light';
        const { data } = await axios_1.default.post(`${backend}${endpoint}`, { url });
        // Print
        if (Array.isArray(data?.findings)) {
            (0, output_1.printSummary)(data.findings);
        }
        (0, output_1.printReport)(data);
        // Save report.json in CWD
        const out = path_1.default.resolve(process.cwd(), 'report.json');
        fs_1.default.writeFileSync(out, JSON.stringify(data, null, 2), 'utf-8');
        logger_1.default.success(`Report saved to ${out}`);
    }
    catch (err) {
        logger_1.default.error(`Scan failed: ${err?.response?.data?.error || err?.message || String(err)}`);
        process.exitCode = 1;
    }
}
//# sourceMappingURL=scan.js.map