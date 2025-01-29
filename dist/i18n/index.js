"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const path_1 = __importDefault(require("path"));
const i18next_1 = __importDefault(require("i18next"));
const i18next_fs_backend_1 = __importDefault(require("i18next-fs-backend"));
const i18next_http_middleware_1 = __importDefault(require("i18next-http-middleware"));
const basePath = path_1.default.resolve();
i18next_1.default
    .use(i18next_fs_backend_1.default)
    .use(i18next_http_middleware_1.default.LanguageDetector)
    .init({
    backend: {
        loadPath: path_1.default.join(basePath, "public", "locale", "{{lng}}", "translation.json"),
    },
    fallbackLng: "en",
    detection: {
        order: ["header", "querystring", "cookie"],
        caches: ["cookie"],
    },
});
exports.default = i18next_1.default;
