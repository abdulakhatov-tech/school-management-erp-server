"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SESSION_EXPIRATION_RULES = void 0;
exports.SESSION_EXPIRATION_RULES = {
    // User roles with session duration rules
    admin: "12h",
    teacher: "8h",
    student: "4h",
    parent: "6h",
    // Specific session types
    rememberMe: "7d",
    default: "1d",
};
