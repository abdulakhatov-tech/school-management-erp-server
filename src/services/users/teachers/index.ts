import { TMeta } from "../../../interfaces/meta";
import { ITeacher } from "../../../interfaces/user";
import SubjectModel from "../../../models/subject";
import { TeacherModel } from "../../../models/user";
import { CreatePropsI, QueryParamsPropsI } from "./interface";

class TeachersService {
  // Get all teachers with pagination, search, and status filtering
  public async getAll({
    page,
    limit,
    search,
    status,
    subject,
    startDate,
    dueDate,
  }: QueryParamsPropsI): Promise<{
    data: ITeacher[];
    meta?: TMeta;
  }> {
    try {
      // Build the query object
      const query: any = {};

      // Add search criteria if provided
      if (search) {
        query.$or = [
          { fullName: { $regex: search, $options: "i" } },
          { username: { $regex: search, $options: "i" } },
        ];
      }

      // Add status filter if provided
      if (status) {
        query.status = status;
      }

      if (subject && subject !== "all") {
        query.subjects = { $in: [subject] };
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
        // Fetch all teachers without pagination
        const data = await TeacherModel.find(query)
          .populate("primaryClass", "name")
          .populate("subjects", "name")
          .exec();
        return { data };
      }

      // Pagination logic
      const skip = (page - 1) * limit;
      const data = await TeacherModel.find(query)
        .populate("primaryClass", "name")
        .populate("subjects", "name")
        .skip(skip)
        .limit(limit)
        .exec();

      // Count the total number of items
      const total = await TeacherModel.countDocuments(query).exec();

      return {
        data,
        meta: {
          total,
          skip,
          limit,
        },
      };
    } catch (error) {
      throw new Error("teacher.errors.failed_to_fetch_teachers");
    }
  }

  // Get teacher by ID
  public async getById(teacherId: string): Promise<ITeacher> {
    try {
      if (!teacherId) {
        throw new Error("teacher.errors.teacher_id_required");
      }

      const teacher = await TeacherModel.findById(teacherId).exec();

      if (!teacher) {
        throw new Error("teacher.errors.teacher_not_found");
      }

      return teacher;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("teacher.errors.failed_to_fetch_teacher");
    }
  }

  // Create a new teacher
  public async create(body: CreatePropsI): Promise<ITeacher> {
    try {
      // Check if username already exists
      const existingUser = await TeacherModel.findOne({
        username: body.username,
      });

      if (existingUser) {
        throw new Error("users.errors.usernameAlreadyExists");
      }

      // Create teacher
      const teacher = await TeacherModel.create(body);

      await SubjectModel.findByIdAndUpdate(
        body.subject, // The subject ID passed in the body
        {
          $push: { teachers: teacher._id }, // Add the new teacher ID to the teachers field
        },
        { new: true }
      );

      return teacher;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("teacher.errors.failed_to_create_teacher");
    }
  }

  // Update teacher by ID
  public async updateById(
    teacherId: string,
    body: CreatePropsI
  ): Promise<ITeacher> {
    try {
      if (!teacherId) {
        throw new Error("teacher.errors.teacher_id_required");
      }

      const updatedteacher = await TeacherModel.findByIdAndUpdate(
        teacherId,
        { $set: body },
        { new: true }
      ).exec();

      if (!updatedteacher) {
        throw new Error("teacher.errors.teacher_not_found");
      }

      if (body.subject) {
        // Remove teacher from previous subject (if any)
        await SubjectModel.updateMany(
          { teachers: teacherId },
          {
            $pull: { teachers: teacherId }, // Remove teacher ID from previous subjects
          }
        );

        // Add teacher to the new subject
        await SubjectModel.findByIdAndUpdate(
          body.subject, // The new subject ID
          {
            $push: { teachers: teacherId }, // Add the teacher ID to the new subject
          },
          { new: true }
        );
      }

      return updatedteacher;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("teacher.errors.failed_to_update_teacher");
    }
  }

  // Delete teacher by ID
  public async deleteById(teacherId: string): Promise<void> {
    try {
      if (!teacherId) {
        throw new Error("teacher.errors.teacher_id_required");
      }

      const deletedteacher = await TeacherModel.findByIdAndDelete(
        teacherId
      ).exec();

      if (!deletedteacher) {
        throw new Error("teacher.errors.teacher_not_found");
      }

      await SubjectModel.updateMany(
        { teachers: teacherId },
        {
          $pull: { teachers: teacherId }, // Remove teacher ID from subjects
        }
      );
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("teacher.errors.failed_to_delete_teacher");
    }
  }
}

export default new TeachersService();
