import { Model, model, Schema } from "mongoose";
import { IAttendance } from "../../interfaces/attendance";

const AttendanceSchema = new Schema<IAttendance>(
  {
    date: {
      type: Date,
      required: true,
      default: Date.now,
    },
    present: {
      type: Boolean,
      default: false,
    },
    late: {
      type: Boolean,
      default: false,
    },
    minutesLate: {
      type: Number,
      default: 0,
    },
    student: {
      type: Schema.Types.ObjectId,
      ref: "student",
      required: true,
    },
    lesson: {
      type: Schema.Types.ObjectId,
      ref: "lesson",
      required: true,
    },
    class: {
      type: Schema.Types.ObjectId,
      ref: "class",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const AttendanceModel: Model<IAttendance> = model<IAttendance>(
  "attendance",
  AttendanceSchema
);

export default AttendanceModel;
