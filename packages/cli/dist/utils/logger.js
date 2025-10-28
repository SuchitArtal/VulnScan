"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const chalk_1 = __importDefault(require("chalk"));
const logger = {
    info: (message) => {
        console.log(chalk_1.default.blue(`[INFO] ${message}`));
    },
    error: (message) => {
        console.error(chalk_1.default.red(`[ERROR] ${message}`));
    },
    warn: (message) => {
        console.warn(chalk_1.default.yellow(`[WARN] ${message}`));
    },
    success: (message) => {
        console.log(chalk_1.default.green(`[SUCCESS] ${message}`));
    },
};
exports.default = logger;
//# sourceMappingURL=logger.js.map