import { Types } from "mongoose";

export interface IAssignment {
  _id: string;
  name: string;
  startDate: Date;
  dueDate: Date;
  lesson: Types.ObjectId;
  results: Array<Types.ObjectId>;
  createdAt: Date;
  updatedAt: Date;
}
