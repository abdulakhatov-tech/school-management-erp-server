import { model, Model, Schema } from "mongoose";

import { IAdmin } from "../../../interfaces/user";
import { AdminStatusEnum, UserGenderEnum } from "../../../interfaces/status";

const AdminSchema = new Schema<IAdmin>(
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
      enum: AdminStatusEnum,
      default: "pending",
    },
    role: {
      type: String,
      enum: ["admin", "super-admin"],
      default: "admin",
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
  },
  {
    timestamps: true,
  }
);

const AdminModel: Model<IAdmin> = model<IAdmin>("admin", AdminSchema);

export default AdminModel;
