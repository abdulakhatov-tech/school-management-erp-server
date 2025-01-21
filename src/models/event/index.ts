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
    startTime: {
      type: Date,
      required: true,
    },
    endTime: {
      type: Date,
      required: true,
    },
    class: {
      type: Schema.Types.ObjectId,
      ref: "class",
    },
  },
  {
    timestamps: true,
  }
);

const AnnouncementModel: Model<IEvent> = model<IEvent>(
  "announcement",
  EventSchema
);

export default AnnouncementModel;
