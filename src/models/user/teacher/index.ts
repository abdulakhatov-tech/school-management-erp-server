import mongoose, { model, Model, Schema } from "mongoose";

import { ITeacher } from "../../../interfaces/user";
import { TeacherStatusEnum, UserGenderEnum } from "../../../interfaces/status";

const TeacherSchema = new Schema<ITeacher>(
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
      enum: TeacherStatusEnum,
      default: "pending",
    },
    role: {
      type: String,
      default: "teacher",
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
      enum: UserGenderEnum,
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
    primaryClass: {
      type: Schema.Types.ObjectId,
      ref: "class",
      default: null,
    },
    subjects: [
      {
        type: Schema.Types.ObjectId,
        ref: "subject",
      },
    ],
    lessons: [
      {
        type: Schema.Types.ObjectId,
        ref: "lesson",
      },
    ],
    assignedClasses: [
      {
        type: Schema.Types.ObjectId,
        ref: "class",
      },
    ],
  },
  {
    timestamps: true,
  }
);

const TeacherModel: Model<ITeacher> = model<ITeacher>("teacher", TeacherSchema);

export default TeacherModel;
