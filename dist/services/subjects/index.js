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
const subject_1 = __importDefault(require("../../models/subject"));
class SubjectsService {
    // Get all subjects with pagination, search, and status filtering
    getAll(_a) {
        return __awaiter(this, arguments, void 0, function* ({ page, limit, search, status, }) {
            try {
                // Build the query object
                const query = {};
                // Add search criteria if provided
                if (search) {
                    query.$or = [{ name: { $regex: search, $options: "i" } }];
                }
                // Add status filter if provided
                if (status) {
                    query.status = status;
                }
                if (!page || !limit) {
                    // Fetch all subjects without pagination
                    const data = yield subject_1.default.find(query)
                        .populate("teachers", "fullName")
                        .exec();
                    return { data };
                }
                // Pagination logic
                const skip = (page - 1) * limit;
                const data = yield subject_1.default.find(query)
                    .populate("teachers", "fullName")
                    .skip(skip)
                    .limit(limit)
                    .exec();
                // Count the total number of items
                const total = yield subject_1.default.countDocuments(query).exec();
                return {
                    data,
                    meta: {
                        total,
                        skip,
                        limit,
                    },
                };
            }
            catch (error) {
                throw new Error("subject.errors.failed_to_fetch_subjects");
            }
        });
    }
    // Get subject by ID
    getById(subjectId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!subjectId) {
                    throw new Error("subject.errors.subject_id_required");
                }
                const data = yield subject_1.default.findById(subjectId)
                    .populate("teachers", "fullName")
                    .exec();
                if (!data) {
                    throw new Error("subject.errors.subject_not_found");
                }
                return data;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("subject.errors.failed_to_fetch_subject");
            }
        });
    }
    // Create a new subject
    create(body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                // Check if name already exists
                const existingSubject = yield subject_1.default.findOne({
                    name: body.name,
                });
                if (existingSubject) {
                    throw new Error("subject.errors.nameAlreadyExists");
                }
                // Create subject
                const data = yield subject_1.default.create(body);
                return data;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("subject.errors.failed_to_create_subject");
            }
        });
    }
    // Update subject by ID
    updateById(subjectId, body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!subjectId) {
                    throw new Error("subject.errors.subject_id_required");
                }
                const updatedSubject = yield subject_1.default.findByIdAndUpdate(subjectId, { $set: body }, { new: true }).exec();
                if (!updatedSubject) {
                    throw new Error("subject.errors.subject_not_found");
                }
                return updatedSubject;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("subject.errors.failed_to_update_subject");
            }
        });
    }
    // Delete subject by ID
    deleteById(subjectId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!subjectId) {
                    throw new Error("subject.errors.subject_id_required");
                }
                const deletedSubject = yield subject_1.default.findByIdAndDelete(subjectId).exec();
                if (!deletedSubject) {
                    throw new Error("subject.errors.subject_not_found");
                }
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("subject.errors.failed_to_delete_subject");
            }
        });
    }
}
exports.default = new SubjectsService();
