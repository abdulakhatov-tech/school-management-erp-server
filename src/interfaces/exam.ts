import { Types } from "mongoose";

export interface IExam {
  _id: string;
  name: string;
  startTime: string;
  endTime: string;
  lesson: Types.ObjectId;
  results: Array<Types.ObjectId>;
  createdAt: Date;
  updatedAt: Date;
}
