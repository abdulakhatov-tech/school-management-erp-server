import { Types } from "mongoose";

type TClassStatus =
  | "pending"
  | "active"
  | "completed"
  | "cancelled"
  | "paused"
  | "archived";

export const ClassStatusEnum = [
  "pending",
  "active",
  "completed",
  "cancelled",
  "paused",
  "archived",
];

export interface IClass {
  _id: string;
  name: string;
  capacity: number;
  status: TClassStatus;
  room: Types.ObjectId;
  teacher: Types.ObjectId;
  lessons: Types.ObjectId[];
  students: Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}
