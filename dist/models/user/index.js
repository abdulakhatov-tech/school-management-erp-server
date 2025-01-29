"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ParentModel = exports.StudentModel = exports.TeacherModel = exports.AdminModel = void 0;
var admin_1 = require("./admin");
Object.defineProperty(exports, "AdminModel", { enumerable: true, get: function () { return __importDefault(admin_1).default; } });
var teacher_1 = require("./teacher");
Object.defineProperty(exports, "TeacherModel", { enumerable: true, get: function () { return __importDefault(teacher_1).default; } });
var student_1 = require("./student");
Object.defineProperty(exports, "StudentModel", { enumerable: true, get: function () { return __importDefault(student_1).default; } });
var parent_1 = require("./parent");
Object.defineProperty(exports, "ParentModel", { enumerable: true, get: function () { return __importDefault(parent_1).default; } });
