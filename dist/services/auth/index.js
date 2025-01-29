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
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const user_1 = require("../../models/user");
const session_expiration_1 = require("../../config/session-expiration");
class AuthService {
    authenticateUser(body) {
        return __awaiter(this, void 0, void 0, function* () {
            const { username, password, sessionType } = body;
            const user = yield this.findUserByUsername(username);
            // Verify the password
            const isPasswordValid = yield this.verifyPassword(password, user.password);
            if (!isPasswordValid) {
                throw new Error("auth.errors.invalidPassword");
            }
            // Expiration duration dynamically based on session type and user role
            const expiresIn = this.getExpirationDuration(user.role, sessionType);
            const token = this.generateJwtToken(user, expiresIn);
            return {
                token,
                user,
            };
        });
    }
    findUserByUsername(username) {
        return __awaiter(this, void 0, void 0, function* () {
            for (const model of this.allUserModels()) {
                let query = model.findOne({ username });
                // If the model is ParentModel, populate the children field
                if (model === user_1.ParentModel) {
                    query = query.populate({
                        path: "children",
                        populate: {
                            path: "class", // Populate the class for each student
                        },
                    });
                }
                const user = yield query;
                if (user) {
                    return user;
                }
            }
            throw new Error("auth.errors.userNotFound");
        });
    }
    generateJwtToken(user, expiresIn) {
        const jwtSecret = process.env.JWT_SECRET || "crm-secret";
        if (!jwtSecret) {
            throw new Error("auth.errors.jwtSecretMissing");
        }
        const payload = {
            userId: user._id,
            role: user.role,
        };
        return jsonwebtoken_1.default.sign(payload, jwtSecret, {
            expiresIn,
        });
    }
    getExpirationDuration(role, sessionType) {
        if (sessionType) {
            // Custom sessionType overrides role-based logic
            return (session_expiration_1.SESSION_EXPIRATION_RULES[sessionType] ||
                session_expiration_1.SESSION_EXPIRATION_RULES.default);
        }
        // Fallback to role-based expiration if no sessionType is provided
        return session_expiration_1.SESSION_EXPIRATION_RULES[role] || session_expiration_1.SESSION_EXPIRATION_RULES.default;
    }
    allUserModels() {
        return [user_1.AdminModel, user_1.TeacherModel, user_1.StudentModel, user_1.ParentModel];
    }
    // Example of verifyPassword function
    verifyPassword(inputPassword, storedPasswordHash) {
        return __awaiter(this, void 0, void 0, function* () {
            if (inputPassword === storedPasswordHash) {
                return true;
            }
            else {
                return false;
            }
            // return bcrypt.compare(inputPassword, storedPasswordHash);
        });
    }
}
exports.default = new AuthService();
