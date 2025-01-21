import { model, Model, Schema } from "mongoose";
import { IAssignment } from "../../interfaces/assignment";

const AssignmentSchema = new Schema<IAssignment>({
  name: {
    type: String,
    required: true,
  },
  startDate: {
    type: Date,
    required: true,
  },
  dueDate: {
    type: Date,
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
  timestamps: true
});

const AssignmentModel: Model<IAssignment> = model<IAssignment>(
  "assignment",
  AssignmentSchema
);

export default AssignmentModel;
