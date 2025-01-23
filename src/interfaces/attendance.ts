import { Types } from "mongoose";

export interface IAttendance {
  _id: string;
  date: Date;
  present: boolean;
  late: boolean;
  minutesLate: number;
  student: Types.ObjectId;
  lesson: Types.ObjectId;
  class: Types.ObjectId;
}
