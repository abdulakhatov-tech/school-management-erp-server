import { model, Model, Schema } from "mongoose";
import { IResult } from "../../interfaces/result";

const ResultSchema = new Schema<IResult>(
  {
    score: {
      type: Number,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    student: {
      type: Schema.Types.ObjectId,
      ref: "student",
    },
    class: {
      type: Schema.Types.ObjectId,
      ref: "class",
      default: null,
    },
    exam: {
      type: Schema.Types.ObjectId,
      ref: "exam",
      default: null,
    },
    assignment: {
      type: Schema.Types.ObjectId,
      ref: "assignment",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const ResultModel: Model<IResult> = model<IResult>("result", ResultSchema);

export default ResultModel;
