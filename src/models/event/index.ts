import { model, Model, Schema } from "mongoose";
import { IEvent } from "../../interfaces/event";

const EventSchema = new Schema<IEvent>(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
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

const AnnouncementModel: Model<IEvent> = model<IEvent>("event", EventSchema);

export default AnnouncementModel;
