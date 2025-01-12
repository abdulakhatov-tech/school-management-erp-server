import { Model, model, Schema, Types } from "mongoose";

import { IClass } from "../../interfaces/class";
import { ClassGradeEnum, ClassStatusEnum } from "./../../interfaces/class";

const ClassSchema = new Schema<IClass>(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    capacity: {
      type: Number,
      default: 0,
    },
    teacher: {
      type: Schema.Types.ObjectId,
      ref: "teacher",
      required: true,
    },
    status: {
      type: String,
      enum: ClassStatusEnum,
      default: "pending",
    },
    room: {
      type: Schema.Types.ObjectId,
      ref: "room",
      required: true,
    },
    lessons: [
      {
        type: Schema.Types.ObjectId,
        ref: "lesson",
      },
    ],
    students: [
      {
        type: Schema.Types.ObjectId,
        ref: "student",
      },
    ],
    grade: {
      type: String,
      enum: ClassGradeEnum,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const ClassModel: Model<IClass> = model<IClass>("class", ClassSchema);

export default ClassModel;
