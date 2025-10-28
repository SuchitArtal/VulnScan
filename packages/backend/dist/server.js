"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const helmet_1 = __importDefault(require("helmet"));
const cors_1 = __importDefault(require("cors"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const health_1 = __importDefault(require("./routes/health"));
const scan_1 = __importDefault(require("./routes/scan"));
const app = (0, express_1.default)();
const PORT = Number(process.env.PORT) || 4000;
// Security & parsing middleware
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)({ origin: '*' }));
app.use(express_1.default.json({ limit: '1mb' }));
app.use(express_1.default.urlencoded({ extended: true }));
// Basic rate limiting
app.use((0, express_rate_limit_1.default)({
    windowMs: 60_000,
    max: Number(process.env.RATE_LIMIT_PER_MIN) || 120,
    standardHeaders: true,
    legacyHeaders: false,
}));
// Routes
app.use('/api/health', health_1.default);
app.use('/api/scan', scan_1.default);
// Root
app.get('/', (_req, res) => {
    res.send('VulnScan Backend is running');
});
// Error handler
// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err, _req, res, _next) => {
    // In production, prefer structured logs
    // eslint-disable-next-line no-console
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
});
// Start the server
app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Server is running on http://localhost:${PORT}`);
});
