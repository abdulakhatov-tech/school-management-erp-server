import { Types } from "mongoose";

export interface IRoom {
  _id: string;
  name: string;
  capacity: number;
  lessons: Array<Types.ObjectId>;
  createdAt: Date;
  updatedAt: Date;
}
