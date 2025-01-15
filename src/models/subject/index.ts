import { Model, model, Schema } from "mongoose";
import { ISubject } from "../../interfaces/subject";

const SubjectSchema = new Schema<ISubject>(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    imgUrl: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["active", "inactive", "pending"],
      default: "pending",
    },
    teachers: [
      {
        type: Schema.Types.ObjectId,
        ref: "teacher",
      },
    ],
    lessons: [
      {
        type: Schema.Types.ObjectId,
        ref: "lesson",
      },
    ],
  },
  {
    timestamps: true,
  }
);

const SubjectModel: Model<ISubject> = model<ISubject>("subject", SubjectSchema);

export default SubjectModel;
