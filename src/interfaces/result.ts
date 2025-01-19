import { Types } from "mongoose";

export interface IResult {
  _id: string;
  score: number;
  description: string;
  student: Types.ObjectId;
  exam: Types.ObjectId;
  assignment: Types.ObjectId;
  class: Types.ObjectId;
  createdAt: string;
  updatedAt: string;
}
