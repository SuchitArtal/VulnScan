"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const scan_1 = require("./commands/scan");
const logger_1 = __importDefault(require("./utils/logger"));
const program = new commander_1.Command();
program
    .name('vulnscan')
    .description('Automated Web Vulnerability Scanner')
    .version('1.0.0');
program
    .command('scan <url>')
    .description('Scan a target URL for vulnerabilities (authorized targets only)')
    .option('--light', 'Run lightweight checks')
    .option('--deep', 'Run deep checks using OWASP ZAP')
    .option('-b, --backend-url <url>', 'Backend base URL', 'http://localhost:4000')
    .action(async (url, options) => {
    logger_1.default.warn('Only scan assets you own or have explicit permission to test.');
    await (0, scan_1.runScan)(url, options);
});
program.parse(process.argv);
//# sourceMappingURL=index.js.map