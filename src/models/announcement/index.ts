import { model, Model, Schema } from "mongoose";
import { IAnnouncement } from "../../interfaces/announcement";

const AnnouncementSchema = new Schema<IAnnouncement>(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    class: {
      type: Schema.Types.ObjectId,
      ref: "class",
      default: null,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "admin", // Dynamically reference either admin or teacher
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "finished"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

const AnnouncementModel: Model<IAnnouncement> = model<IAnnouncement>(
  "announcement",
  AnnouncementSchema
);

export default AnnouncementModel;
