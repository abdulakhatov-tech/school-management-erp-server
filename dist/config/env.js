"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const { CLIENT_URL, MONGO_URI, PORT } = process.env;
if (!CLIENT_URL || !MONGO_URI) {
    throw new Error("Required environment variables CLIENT_URL or MONGO_URI are missing.");
}
exports.default = {
    CLIENT_URL,
    MONGO_URI,
    PORT: PORT || 8000,
};
