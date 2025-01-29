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
const user_1 = require("../../models/user");
const payment_1 = __importDefault(require("../../models/payment"));
const subject_1 = __importDefault(require("../../models/subject"));
const attendance_1 = __importDefault(require("../../models/attendance"));
class AnalyticsService {
    getAnalytics(date) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { adminsCount, teachersCount, studentsCount, parentsCount, subjectsCount, maleStudents, femaleStudents, } = yield this.getDataCount(date);
                const { weeklyAttendance } = yield this.getWeeklyAttendance(date);
                const { financeChartData } = yield this.getFinanceChartData(date);
                return {
                    adminsCount,
                    teachersCount,
                    studentsCount,
                    parentsCount,
                    subjectsCount,
                    maleStudents,
                    femaleStudents,
                    weeklyAttendance,
                    financeChartData,
                };
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("analytics.errors.failed_to_get_analytics");
            }
        });
    }
    getDataCount(date) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const endOfDay = this.getEndOfDay(date);
                const [adminsCount, teachersCount, studentsCount, parentsCount, subjectsCount,] = yield Promise.all([
                    user_1.AdminModel.countDocuments({ createdAt: { $lte: endOfDay } }),
                    user_1.TeacherModel.countDocuments({ createdAt: { $lte: endOfDay } }),
                    user_1.StudentModel.countDocuments({ createdAt: { $lte: endOfDay } }),
                    user_1.ParentModel.countDocuments({ createdAt: { $lte: endOfDay } }),
                    subject_1.default.countDocuments({ createdAt: { $lte: endOfDay } }),
                ]);
                const [maleStudents, femaleStudents] = yield Promise.all([
                    user_1.StudentModel.countDocuments({
                        createdAt: { $lte: endOfDay },
                        gender: "male",
                    }),
                    user_1.StudentModel.countDocuments({
                        createdAt: { $lte: endOfDay },
                        gender: "female",
                    }),
                ]);
                return {
                    adminsCount,
                    teachersCount,
                    studentsCount,
                    parentsCount,
                    subjectsCount,
                    maleStudents,
                    femaleStudents,
                };
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("analytics.errors.failed_to_get_data_count");
            }
        });
    }
    getWeeklyAttendance(date) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const parsedDate = new Date(date);
                if (isNaN(parsedDate.getTime())) {
                    throw new Error("analytics.validation.invalid_date");
                }
                const startOfWeek = this.getStartOfWeek(date);
                const endOfWeek = new Date(startOfWeek);
                endOfWeek.setDate(startOfWeek.getDate() + 6); // End of the week (7 days after the start)
                // Standardize dates to UTC for comparison
                const startOfWeekUTC = new Date(Date.UTC(startOfWeek.getFullYear(), startOfWeek.getMonth(), startOfWeek.getDate()));
                const endOfWeekUTC = new Date(Date.UTC(endOfWeek.getFullYear(), endOfWeek.getMonth(), endOfWeek.getDate()));
                const weeklyAttendance = yield attendance_1.default.aggregate([
                    {
                        $match: {
                            date: { $gte: startOfWeek, $lte: endOfWeek },
                        },
                    },
                    {
                        $group: {
                            _id: "$student", // Group by student
                            totalAttendances: { $sum: 1 }, // Total number of attendance records for each student
                            presentCount: {
                                $sum: {
                                    $cond: [{ $eq: ["$present", true] }, 1, 0], // Count the number of present days
                                },
                            },
                        },
                    },
                    {
                        $lookup: {
                            from: "students", // Join with the students collection
                            localField: "_id",
                            foreignField: "_id",
                            as: "studentDetails",
                        },
                    },
                    {
                        $unwind: "$studentDetails", // Flatten the student details array
                    },
                    {
                        $project: {
                            student: "$studentDetails.fullName", // Extract student name
                            totalAttendances: 1,
                            presentCount: 1,
                            _id: 0,
                        },
                    },
                ]);
                return {
                    weeklyAttendance,
                };
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("analytics.errors.failed_to_get_weekly_attendance");
            }
        });
    }
    getFinanceChartData(date) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const startOfYear = new Date(date);
                startOfYear.setMonth(0); // Set to January of the current year
                startOfYear.setDate(1); // First day of the year
                const endOfYear = new Date(date);
                endOfYear.setMonth(11); // Set to December of the current year
                endOfYear.setDate(31); // Last day of the year
                const financeChartData = yield payment_1.default.aggregate([
                    {
                        $match: {
                            "transactions.paymentDate": {
                                $gte: startOfYear,
                                $lte: endOfYear,
                            },
                        },
                    },
                    {
                        $unwind: "$transactions", // Flatten the transactions array
                    },
                    {
                        $group: {
                            _id: {
                                year: { $year: "$transactions.paymentDate" }, // Group by year
                                month: { $month: "$transactions.paymentDate" }, // Group by month
                            },
                            totalIncome: { $sum: "$transactions.amountPaid" }, // Sum of all paid amounts per month
                            totalExpense: {
                                $sum: {
                                    $subtract: [
                                        "$transactions.totalAmount", // Total amount billed
                                        "$transactions.amountPaid", // Subtract paid amount to estimate expense
                                    ],
                                },
                            },
                        },
                    },
                    {
                        $sort: { "_id.month": 1 }, // Sort by month (ascending order)
                    },
                    {
                        $project: {
                            month: "$_id.month", // The month number (1-12)
                            income: "$totalIncome", // The total income for the month
                            expense: "$totalExpense", // The estimated expense for the month
                            _id: 0, // Exclude _id
                        },
                    },
                ]);
                // Map numeric month to month name (e.g., 1 -> Jan, 2 -> Feb, etc.)
                const monthNames = [
                    "Jan",
                    "Feb",
                    "Mar",
                    "Apr",
                    "May",
                    "Jun",
                    "Jul",
                    "Aug",
                    "Sep",
                    "Oct",
                    "Nov",
                    "Dec",
                ];
                // Format the data with month names
                const formattedData = financeChartData.map((entry) => ({
                    name: monthNames[entry.month - 1], // Get the month name (1 -> Jan, 2 -> Feb, etc.)
                    income: entry.income,
                    expense: entry.expense,
                }));
                // Fill missing months with zero income and expense if there is no data for that month
                const fullYearData = monthNames.map((month, index) => {
                    const monthData = formattedData.find((entry) => entry.name === month);
                    return {
                        name: month,
                        income: monthData ? monthData.income : 0,
                        expense: monthData ? monthData.expense : 0,
                    };
                });
                return {
                    financeChartData: fullYearData,
                };
            }
            catch (error) {
                console.error(error);
                throw error instanceof Error
                    ? error
                    : new Error("analytics.errors.failed_to_get_finance_chart_data");
            }
        });
    }
    // Helper function to get the start of the week (Monday)
    getStartOfWeek(date) {
        const parsedDate = new Date(date);
        const dayOfWeek = parsedDate.getDay();
        const diff = parsedDate.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1); // Adjust if Sunday (0)
        const startOfWeek = new Date(parsedDate.setDate(diff));
        startOfWeek.setHours(0, 0, 0, 0); // Set to midnight (start of day)
        return new Date(startOfWeek); // Ensure no side effects by returning a new Date object
    }
    // Helper function to return the end of the day (23:59:59)
    getEndOfDay(date) {
        const parsedDate = new Date(date);
        parsedDate.setUTCHours(23, 59, 59, 999); // Ensure it's the end of the day
        return parsedDate;
    }
}
exports.default = new AnalyticsService();
