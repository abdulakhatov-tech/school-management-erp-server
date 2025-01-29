"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadMultipleImages = exports.uploadImage = void 0;
const promises_1 = __importDefault(require("fs/promises"));
const cloudinary_1 = __importDefault(require("../../config/cloudinary"));
const uploadImage = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    try {
        if (!req.file) {
            throw new Error("upload.errors.fileNotUploaded");
        }
        if (req.file && Array.isArray(req.file)) {
            throw new Error("upload.errors.multipleFilesNotAllowed");
        }
        // Process the image here using the uploaded file
        const imgUrl = yield cloudinary_1.default.uploader.upload((_a = req === null || req === void 0 ? void 0 : req.file) === null || _a === void 0 ? void 0 : _a.path, {
            folder: "crm",
        });
        // Remove the file from the local filesystem
        yield promises_1.default.unlink((_b = req === null || req === void 0 ? void 0 : req.file) === null || _b === void 0 ? void 0 : _b.path);
        res.status(200).json({
            success: true,
            message: req.t("upload.success.successMessage"),
            imgUrl: imgUrl === null || imgUrl === void 0 ? void 0 : imgUrl.secure_url,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.uploadImage = uploadImage;
const uploadMultipleImages = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        if (!req.files || !Array.isArray(req.files)) {
            throw new Error("upload.errors.filesNotUploaded");
        }
        if (req.files.length > 4) {
            throw new Error("upload.errors.maxFilesExceeded");
        }
        const imgUrls = yield Promise.all(req.files.map((file) => __awaiter(void 0, void 0, void 0, function* () {
            const imgUrl = yield cloudinary_1.default.uploader.upload(file.path, {
                folder: "crm",
            });
            // Remove the file from the local filesystem
            yield promises_1.default.unlink(file.path);
            return imgUrl === null || imgUrl === void 0 ? void 0 : imgUrl.secure_url;
        })));
        res.status(200).json({
            success: true,
            message: req.t("upload.success.successMessages"),
            imgUrls,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.uploadMultipleImages = uploadMultipleImages;
