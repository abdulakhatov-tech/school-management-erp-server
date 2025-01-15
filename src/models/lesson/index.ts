import { model, Model, Schema } from "mongoose";
import { ILesson } from "../../interfaces/lesson";

const LessonSchema = new Schema<ILesson>(
  {
    name: {
      type: String,
      required: true,
    },
    day: {
      type: String,
      enum: ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY"],
      required: true,
    },
    startTime: {
      type: String,
      required: true,
    },
    endTime: {
      type: String,
      required: true,
    },
    subject: {
      type: Schema.Types.ObjectId,
      ref: "subject",
      required: true,
    },
    class: {
      type: Schema.Types.ObjectId,
      ref: "class",
      required: true,
    },
    teacher: {
      type: Schema.Types.ObjectId,
      ref: "teacher",
      required: true,
    },
    videos: [
      {
        type: String,
        default: "",
      },
    ],
    exams: [
      {
        type: Schema.Types.ObjectId,
        ref: "exam",
      },
    ],
    assignments: [
      {
        type: Schema.Types.ObjectId,
        ref: "assignment",
      },
    ],
    attendances: [
      {
        type: Schema.Types.ObjectId,
        ref: "attendance",
      },
    ],
    status: {
      type: String,
      enum: ["scheduled", "ongoing", "completed", "cancelled"],
      default: "scheduled",
    },
  },
  {
    timestamps: true,
  }
);

const LessonModel: Model<ILesson> = model<ILesson>("lesson", LessonSchema);

export default LessonModel;
