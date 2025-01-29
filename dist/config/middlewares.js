"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.configureMiddlewares = void 0;
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const i18next_http_middleware_1 = __importDefault(require("i18next-http-middleware"));
const express_1 = __importDefault(require("express"));
const i18n_1 = __importDefault(require("../i18n"));
const env_1 = __importDefault(require("./env"));
const api_1 = require("../errors/api");
const configureMiddlewares = (app) => {
    // Helmet options
    const helmetOptions = {
        contentSecurityPolicy: false,
        frameguard: { action: "deny" },
    };
    // CORS options
    const corsOptions = {
        origin: env_1.default.CLIENT_URL,
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
        optionsSuccessStatus: 200,
    };
    app.use((0, helmet_1.default)(helmetOptions));
    app.use((0, cors_1.default)(corsOptions));
    app.use(express_1.default.json());
    app.use(i18next_http_middleware_1.default.handle(i18n_1.default));
    app.use(express_1.default.urlencoded({ extended: true }));
    app.use(express_1.default.static("public"));
    // API routes
    app.use("/api", require("../routes").default);
    // Handle unknown routes
    app.all("*", (req, res, next) => {
        const err = new Error(`Can't find ${req.originalUrl} on the server!`);
        err.statusCode = 404;
        next(err);
    });
    // Error handler
    app.use(api_1.apiErrorHandler);
};
exports.configureMiddlewares = configureMiddlewares;
