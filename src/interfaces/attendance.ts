import { Types } from "mongoose";

export interface IAttendance {
  _id: string;
  date: Date;
  present: boolean;
  student: Types.ObjectId;
  lesson: Types.ObjectId;
}
