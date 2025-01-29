"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mapZodErrors = void 0;
// Helper function to map Zod errors
const mapZodErrors = (error, req) => {
    return error.errors.reduce((acc, err) => {
        const fieldPath = err.path.join(".");
        acc[fieldPath] = req.t(err.message);
        return acc;
    }, {});
};
exports.mapZodErrors = mapZodErrors;
