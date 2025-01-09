import { Types } from "mongoose";

export interface IClass {
  _id: string;
  name: string;
  capacity: number;
  teacher: Types.ObjectId;
  lessons: Types.ObjectId[];
  students: Types.ObjectId[];
  grade:
    | "1 Grade"
    | "2 Grade"
    | "3 Grade"
    | "4 Grade"
    | "5 Grade"
    | "6 Grade"
    | "7 Grade"
    | "8 Grade"
    | "9 Grade"
    | "10 Grade"
    | "11 Grade";
  createdAt: Date;
  updatedAt: Date;
}
