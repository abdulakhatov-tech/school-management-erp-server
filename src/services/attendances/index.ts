import mongoose, { Types } from "mongoose";
import { IAttendance } from "../../interfaces/attendance";
import { TMeta } from "../../interfaces/meta";
import AttendanceModel from "../../models/attendance";
import { CreatePropsI, QueryParamsPropsI } from "./interface";
import { StudentModel } from "../../models/user";
import LessonModel from "../../models/lesson";

class AttendancesService {
  // Get all attendances with pagination, search, and status filtering
  public async getAll({
    page,
    limit,
    search,
    lesson,
    class: className,
    startDate,
    dueDate,
  }: QueryParamsPropsI): Promise<{
    data: IAttendance[];
    meta?: TMeta;
  }> {
    try {
      // Build the query object
      const query: any = {};

      // Add search criteria if provided
      // if (search) {
      //   query.$or = [
      //     { "student.fullName": { $regex: search.toString(), $options: "i" } },
      //   ];
      // }
      let data;

      // Add lesson filter
      if (lesson && lesson !== "all") {
        query.lesson = lesson;
      }

      // Add lesson filter
      if (className && className !== "all") {
        query.class = className;
      }

      // Add date range filter if provided
      if (startDate || dueDate) {
        query.createdAt = {};
        if (startDate) {
          query.createdAt.$gte = new Date(startDate); // Start date filter
        }
        if (dueDate) {
          query.createdAt.$lte = new Date(dueDate); // End date filter
        }
      }

      if (!page || !limit) {
        // Fetch all attendances without pagination
        data = await AttendanceModel.find(query)
          .populate("lesson", "name")
          .populate("student", "fullName")
          .populate("class", "name")
          .exec();

        if (search) {
          const searchString = String(search); // Convert to string
          console.log("Search String for Regex:", searchString); // Log for debugging

          // Filter data by student full name
          data = data.filter((attendance: any) =>
            attendance.student?.fullName
              ?.toLowerCase()
              .includes(searchString.toLowerCase())
          );
        }
        return { data };
      }

      // Pagination logic
      const skip = (page - 1) * limit;
      data = await AttendanceModel.find(query)
        .populate("lesson", "name")
        .populate("student", "fullName")
        .populate("class", "name")
        .skip(skip)
        .limit(limit)
        .exec();

      if (search) {
        const searchString = String(search); // Convert to string

        // Filter data by student full name
        data = data.filter((attendance: any) =>
          attendance.student?.fullName
            ?.toLowerCase()
            .includes(searchString.toLowerCase())
        );
      }

      // Count the total number of items
      const total = await AttendanceModel.countDocuments(query).exec();

      return {
        data,
        meta: {
          total,
          skip,
          limit,
        },
      };
    } catch (error) {
      throw new Error("attendance.errors.failed_to_fetch_attendances");
    }
  }

  // Get attendance by ID
  public async getById(attendanceId: string): Promise<IAttendance> {
    try {
      if (!attendanceId) {
        throw new Error("attendance.errors.attendance_id_required");
      }

      const attendance = await AttendanceModel.findById(attendanceId)
        .populate("class", "name")
        .populate("createdBy", "fullName role")
        .exec();

      if (!attendance) {
        throw new Error("attendance.errors.attendance_not_found");
      }

      return attendance;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("attendance.errors.failed_to_fetch_attendance");
    }
  }

  // Create a new attendance
  public async createMany(body: CreatePropsI[]): Promise<IAttendance[]> {
    try {
      const mappedBody = body.map((item) => ({
        ...item,
        student: new Types.ObjectId(item.student),
        lesson: new Types.ObjectId(item.lesson),
        class: new Types.ObjectId(item.class),
      }));

      // Create attendance
      const data = await AttendanceModel.insertMany(mappedBody);

      const attendanceIds = data.map((item) => item._id); // Extract created attendance IDs

      await Promise.all(
        mappedBody.map(async (item, index) => {
          await StudentModel.findByIdAndUpdate(
            item.student,
            {
              $push: { attendances: attendanceIds[index] }, // Push the corresponding attendance ID
            },
            { new: true } // Return the updated document
          );
        })
      );

      // Update Lesson's attendances field
      await Promise.all(
        mappedBody.map(async (item, index) => {
          await LessonModel.findByIdAndUpdate(
            item.lesson,
            {
              $push: { attendances: attendanceIds[index] }, // Push the corresponding attendance ID
            },
            { new: true }
          );
        })
      );

      return data.map((item) => item.toObject<IAttendance>());
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("attendance.errors.failed_to_create_attendance");
    }
  }

  // Update attendance by ID
  public async updateById() {}

  public async deleteById() {}
}

export default new AttendancesService();
