import { Model, model, Schema } from "mongoose";
import { IRoom } from "../../interfaces/room";

const RoomSchema = new Schema<IRoom>(
  {
    name: {
      type: String,
      required: true,
    },
    capacity: {
      type: Number,
      required: true,
    },
    // lessons: [
    //   {
    //     type: Schema.Types.ObjectId,
    //     ref: "lesson",
    //   },
    // ],
  },
  {
    timestamps: true,
  }
);

const RoomModel: Model<IRoom> = model<IRoom>("room", RoomSchema);

export default RoomModel;
