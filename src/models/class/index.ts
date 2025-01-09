import { Model, model, Schema, Types } from "mongoose";
import { IClass } from "../../interfaces/class";

const ClassSchema = new Schema<IClass>(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    capacity: {
      type: Number,
      required: true,
      min: 1,
      max: 100,
    },
    teacher: {
      type: Schema.Types.ObjectId,
      ref: "teacher",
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
      required: true,
      enum: [
        "1 Grade",
        "2 Grade",
        "3 Grade",
        "4 Grade",
        "5 Grade",
        "6 Grade",
        "7 Grade",
        "8 Grade",
        "9 Grade",
        "10 Grade",
        "11 Grade",
      ],
    },
  },
  {
    timestamps: true,
  }
);

const ClassModel: Model<IClass> = model<IClass>("class", ClassSchema);

export default ClassModel;
