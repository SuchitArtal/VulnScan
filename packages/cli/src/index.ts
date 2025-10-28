import { Command } from 'commander';
import { runScan } from './commands/scan';
import logger from './utils/logger';

const program = new Command();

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
    logger.warn('Only scan assets you own or have explicit permission to test.');
    await runScan(url, options);
  });

program.parse(process.argv);