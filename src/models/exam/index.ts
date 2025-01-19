import { model, Model, Schema } from "mongoose";
import { IExam } from "../../interfaces/exam";

const ExamSchema = new Schema<IExam>(
  {
    name: {
      type: String,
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
    lesson: {
      type: Schema.Types.ObjectId,
      ref: "lesson",
      required: true,
    },
    results: [
      {
        type: Schema.Types.ObjectId,
        ref: "result",
      },
    ],
  },
  {
    timestamps: true,
  }
);

const ExamModel: Model<IExam> = model<IExam>("exam", ExamSchema);

export default ExamModel;
