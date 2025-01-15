import { Types } from "mongoose";

export type TWeekDays =
  | "MONDAY"
  | "TUESDAY"
  | "WEDNESDAY"
  | "THURSDAY"
  | "FRIDAY";

export interface ILesson {
  _id: string;
  name: string;
  day: TWeekDays;
  startTime: string;
  endTime: string;
  subject: Types.ObjectId;
  class: Types.ObjectId;
  teacher: Types.ObjectId;
  videos: string[];
  exams: Array<Types.ObjectId>;
  assignments: Array<Types.ObjectId>;
  attendances: Array<Types.ObjectId>;
  createdAt: Date;
  updatedAt: Date;
  status: string;
}
