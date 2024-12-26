import { model, Model, Schema } from "mongoose";
import { IParent } from "../../../interfaces/user";
import { ParentStatusEnum } from "../../../interfaces/status";

const ParentSchema = new Schema<IParent>(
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
      enum: ParentStatusEnum,
      default: "active",
    },
    role: {
      type: String,
      default: "parent",
    },
    profilePhoto: {
      type: String,
      default: null,
    },
    children: [
      {
        type: Schema.Types.ObjectId,
        ref: "student",
      },
    ],
  },
  {
    timestamps: true,
  }
);

const ParentModel: Model<IParent> = model<IParent>("parent", ParentSchema);

export default ParentModel;
