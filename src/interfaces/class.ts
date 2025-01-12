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

export const ClassGradeEnum = [
  "1-a",
  "1-b",
  "1-c",
  "2-a",
  "2-b",
  "2-c",
  "3-a",
  "3-b",
  "3-c",
  "4-a",
  "4-b",
  "4-c",
  "5-a",
  "5-b",
  "5-c",
  "6-a",
  "6-b",
  "6-c",
  "7-a",
  "7-b",
  "7-c",
  "8-a",
  "8-b",
  "8-c",
  "9-a",
  "9-b",
  "9-c",
  "10-a",
  "10-b",
  "10-c",
  "11-a",
  "11-b",
  "11-c",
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
  grade:
    | "1-a"
    | "1-b"
    | "1-c"
    | "2-a"
    | "2-b"
    | "2-c"
    | "3-a"
    | "3-b"
    | "3-c"
    | "4-a"
    | "4-b"
    | "4-c"
    | "5-a"
    | "5-b"
    | "5-c"
    | "6-a"
    | "6-b"
    | "6-c"
    | "7-a"
    | "7-b"
    | "7-c"
    | "8-a"
    | "8-b"
    | "8-c"
    | "9-a"
    | "9-b"
    | "9-c"
    | "10-a"
    | "10-b"
    | "10-c"
    | "11-a"
    | "11-b"
    | "11-c";
  createdAt: Date;
  updatedAt: Date;
}
