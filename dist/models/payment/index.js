"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const PaymentSchema = new mongoose_1.Schema({
    lesson: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "lesson",
        required: true,
    },
    student: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "student",
        required: true,
    },
    totalAmountRequired: {
        type: Number,
        required: true,
    },
    totalAmountPaid: {
        type: Number,
        default: 0,
    },
    paymentStatus: {
        type: String,
        enum: ["pending", "partially_paid", "paid", "late"],
        default: "pending",
    },
    dueDate: {
        type: Date,
        required: true, // The date by which the payment should be completed
    },
    gracePeriodDays: {
        type: Number,
        default: 0, // Optional: Number of days allowed after due date without marking late
    },
    isLate: {
        type: Boolean,
        default: false,
    },
    transactions: [
        {
            amountPaid: {
                type: Number,
                required: true,
            },
            paymentDate: {
                type: Date,
                default: Date.now,
            },
            paymentMethod: {
                type: String,
                enum: ["card", "cash", "bank_transfer"],
                required: true,
            },
            paymentScreenshot: {
                type: String, // URL of payment proof (optional)
            },
        },
    ],
});
// Middleware to update payment status and check for late payments
PaymentSchema.pre("save", function (next) {
    const payment = this;
    const totalPaid = payment.transactions.reduce((sum, tx) => sum + tx.amountPaid, 0);
    payment.totalAmountPaid = totalPaid;
    // Calculate if the payment is late
    const currentDate = new Date();
    const gracePeriodEnd = new Date(payment.dueDate);
    gracePeriodEnd.setDate(gracePeriodEnd.getDate() + payment.gracePeriodDays);
    if (totalPaid >= payment.totalAmountRequired) {
        payment.paymentStatus = "paid";
        payment.isLate = false;
    }
    else if (totalPaid > 0 && currentDate > gracePeriodEnd) {
        payment.paymentStatus = "late";
        payment.isLate = true;
    }
    else if (totalPaid > 0) {
        payment.paymentStatus = "partially_paid";
        payment.isLate = false;
    }
    else {
        payment.paymentStatus = "pending";
        payment.isLate = false;
    }
    next();
});
const PaymentModel = (0, mongoose_1.model)("payment", PaymentSchema);
exports.default = PaymentModel;
