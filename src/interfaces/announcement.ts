import { Types } from "mongoose";

export interface IAnnouncement {
  _id: string;
  name: string;
  description: string;
  date: Date;
  class?: Types.ObjectId;
  createdBy: Types.ObjectId;
  status: "pending" | "approved" | "rejected" | "finished";
  createdAt: Date;
  updatedAt: Date;
}
