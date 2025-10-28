import chalk from 'chalk';

export function printSummary(results: any[]) {
    if (!Array.isArray(results)) return;
    console.log(chalk.bold('Scan Summary:'));
    for (const r of results) {
        const color = r.severity === 'Critical' ? chalk.red : r.severity === 'High' ? chalk.yellow : r.severity === 'Medium' ? chalk.blue : chalk.green;
        console.log(color(`${r.severity}: ${r.description}`));
    }
}

export function printReport(report: any) {
    console.log(chalk.bold('Detailed Report:'));
    console.log(JSON.stringify(report, null, 2));
}

export function printError(message: string) {
    console.error(chalk.red(`Error: ${message}`));
}