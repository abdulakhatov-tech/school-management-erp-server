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
exports.signIn = void 0;
const auth_1 = __importDefault(require("../../services/auth"));
const auth_2 = require("../../validations/auth");
const signIn = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // Validating the request body
        const body = yield (0, auth_2.validateSignIn)(req.body);
        // Authenticating the user
        const data = yield auth_1.default.authenticateUser(body);
        res.status(200).json({
            success: true,
            message: req.t("auth.success.message"),
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.signIn = signIn;
