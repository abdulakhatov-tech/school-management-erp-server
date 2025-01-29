"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiErrorHandler = void 0;
const zod_1 = require("zod");
const helpers_1 = require("../helpers");
// Error handler function
const apiErrorHandler = (error, req, res, next) => {
    // Handle Zod validation errors
    if (error instanceof zod_1.z.ZodError) {
        const zodErrors = (0, helpers_1.mapZodErrors)(error, req);
        return res.status(400).json({
            success: false,
            message: "Validation error",
            errors: zodErrors,
        });
    }
    const statusCode = (error === null || error === void 0 ? void 0 : error.statusCode) || 500;
    const message = (error === null || error === void 0 ? void 0 : error.message) || "Internal Server Error";
    return res.status(statusCode).json({
        success: false,
        message: req.t(message),
    });
};
exports.apiErrorHandler = apiErrorHandler;
