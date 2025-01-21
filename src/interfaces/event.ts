import { Types } from "mongoose";

export interface IEvent {
  _id: string;
  name: string;
  description: string;
  startTime: Date;
  endTime: Date;
  class: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}
