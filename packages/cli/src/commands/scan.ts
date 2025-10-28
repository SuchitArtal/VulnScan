import axios from 'axios';
import fs from 'fs';
import path from 'path';
import logger from '../utils/logger';
import { printReport, printSummary } from '../utils/output';

export async function runScan(url: string, options: { light?: boolean; deep?: boolean; backendUrl?: string }) {
  const backend = options.backendUrl || process.env.VULNSCAN_BACKEND || 'http://localhost:4000';

  if (!options.light && !options.deep) {
    logger.error('Please specify a scan type: --light or --deep');
    process.exitCode = 1;
    return;
  }

  try {
    const endpoint = options.deep ? '/api/scan/deep' : '/api/scan/light';
    const { data } = await axios.post(`${backend}${endpoint}`, { url });

    // Print
    if (Array.isArray(data?.findings)) {
      printSummary(data.findings);
    }
    printReport(data);

    // Save report.json in CWD
    const out = path.resolve(process.cwd(), 'report.json');
    fs.writeFileSync(out, JSON.stringify(data, null, 2), 'utf-8');
    logger.success(`Report saved to ${out}`);
  } catch (err: any) {
    logger.error(`Scan failed: ${err?.response?.data?.error || err?.message || String(err)}`);
    process.exitCode = 1;
  }
}