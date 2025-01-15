import { Types } from "mongoose";

export interface ISubject {
  _id: string;
  name: string;
  imgUrl: string;
  description: string;
  status: "active" | "inactive" | "pending";
  teachers: Array<Types.ObjectId>;
  lessons: Array<Types.ObjectId>;
  createdAt: Date;
  updatedAt: Date;
}
