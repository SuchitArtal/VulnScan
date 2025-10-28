import chalk from 'chalk';

const logger = {
  info: (message: string) => {
    console.log(chalk.blue(`[INFO] ${message}`));
  },
  error: (message: string) => {
    console.error(chalk.red(`[ERROR] ${message}`));
  },
  warn: (message: string) => {
    console.warn(chalk.yellow(`[WARN] ${message}`));
  },
  success: (message: string) => {
    console.log(chalk.green(`[SUCCESS] ${message}`));
  },
};

export default logger;