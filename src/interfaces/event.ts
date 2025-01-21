import { Types } from "mongoose";

export interface IEvent {
  _id: string;
  name: string;
  description: string;
  startDate: Date;
  endDate: Date;
  class?: Types.ObjectId;
  createdBy: Types.ObjectId;
  status: "pending" | "approved" | "rejected" | "finished";
  createdAt: Date;
  updatedAt: Date;
}
