import { model, Model, Schema } from "mongoose";
import { IStudent } from "../../../interfaces/user";
import { StudentStatusEnum } from "../../../interfaces/status";

const StudentSchema = new Schema<IStudent>(
  {
    fullName: {
      type: String,
      required: true,
    },
    phoneNumber: {
      type: String,
      required: true,
    },
    username: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      default: null,
    },
    password: {
      type: String,
      required: true,
    },
    isActive: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: StudentStatusEnum,
      default: "enrolled",
    },
    role: {
      type: String,
      default: "student",
    },
    address: {
      type: String,
      required: true,
    },
    profilePhoto: {
      type: String,
      default: null,
    },
    gender: {
      type: String,
      enum: ["male", "female"],
      required: true,
    },
    birthday: {
      type: Date,
      required: true,
    },
    bio: {
      type: String,
      default: null,
    },
    parent: {
      type: Schema.Types.ObjectId,
      ref: "parent",
      default: null,
    },
    class: {
      type: Schema.Types.ObjectId,
      ref: "class",
      required: true,
    },
    attendances: [
      {
        type: Schema.Types.ObjectId,
        ref: "attendance",
        default: null,
      },
    ],
    results: [
      {
        type: Schema.Types.ObjectId,
        ref: "result",
        default: null,
      },
    ],
    payments: [
      {
        type: Schema.Types.ObjectId,
        ref: "payment",
        default: null,
      },
    ],
  },
  {
    timestamps: true,
  }
);

const StudentModel: Model<IStudent> = model<IStudent>("student", StudentSchema);

export default StudentModel;
