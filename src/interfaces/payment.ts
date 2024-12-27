import { Types } from "mongoose";

interface ITransaction {
  amountPaid: number;
  paymentDate: Date;
  paymentMethod: "card" | "cash" | "bank_transfer";
  paymentScreenshot?: string; // Optional: Proof of payment screenshot
}

export interface IPayment {
  _id: string;
  lesson: Types.ObjectId;
  student: Types.ObjectId;
  totalAmountRequired: number; // Total fee for the course
  totalAmountPaid: number; // Total amount paid so far
  paymentStatus: "pending" | "partially_paid" | "paid" | "late"; // Overall status
  dueDate: Date; // Date when full payment is due
  gracePeriodDays: number; // Optional: Grace period after due date
  isLate: boolean; // Marks if the payment is late
  transactions: ITransaction[]; // List of individual transactions
}
