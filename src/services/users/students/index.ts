import { TMeta } from "../../../interfaces/meta";
import { IStudent } from "../../../interfaces/user";
import ClassModel from "../../../models/class";
import { StudentModel } from "../../../models/user";
import { CreatePropsI, QueryParamsPropsI } from "./interface";

class StudentsService {
  // Get all students with pagination, search, and status filtering
  public async getAll({
    page,
    limit,
    search,
    status,
    class: classId,
    startDate,
    dueDate,
  }: QueryParamsPropsI): Promise<{
    data: IStudent[];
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

      // Add class filter if provided
      if (classId && classId !== "all") {
        query.class = classId;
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
        // Fetch all students without pagination
        const data = await StudentModel.find(query)
          .populate("parent", "fullName phoneNumber")
          .populate("class", "name")
          .exec();
        return { data };
      }

      // Pagination logic
      const skip = (page - 1) * limit;
      const data = await StudentModel.find(query)
        .populate("parent", "fullName phoneNumber")
        .populate("class", "name")
        .skip(skip)
        .limit(limit)
        .exec();

      // Count the total number of items
      const total = await StudentModel.countDocuments(query).exec();

      return {
        data,
        meta: {
          total,
          skip,
          limit,
        },
      };
    } catch (error) {
      throw new Error("student.errors.failed_to_fetch_students");
    }
  }

  // Get student by ID
  public async getById(studentId: string): Promise<IStudent> {
    try {
      if (!studentId) {
        throw new Error("student.errors.student_id_required");
      }

      const student = await StudentModel.findById(studentId)
        .populate("class", "name")
        .exec();

      if (!student) {
        throw new Error("student.errors.student_not_found");
      }

      return student;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("student.errors.failed_to_fetch_student");
    }
  }

  // Create a new student
  public async create(body: CreatePropsI): Promise<IStudent> {
    try {
      // Check if username already exists
      const existingUser = await StudentModel.findOne({
        username: body.username,
      });

      if (existingUser) {
        throw new Error("users.errors.usernameAlreadyExists");
      }

      // Create student
      const student = await StudentModel.create(body);

      if (body.class) {
        await ClassModel.findByIdAndUpdate(
          body.class,
          { $push: { students: student._id } },
          { new: true }
        ).exec();
      }

      return student;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("student.errors.failed_to_create_student");
    }
  }

  // Update student by ID
  public async updateById(
    studentId: string,
    body: CreatePropsI
  ): Promise<IStudent> {
    try {
      if (!studentId) {
        throw new Error("student.errors.student_id_required");
      }

      const existingStudent = await StudentModel.findById(studentId).exec();

      if (!existingStudent) {
        throw new Error("student.errors.student_not_found");
      }

      // Update the class's students if the class has changed
      if (body.class && body.class !== String(existingStudent.class)) {
        // Remove the student from the previous class
        if (existingStudent.class) {
          await ClassModel.findByIdAndUpdate(
            existingStudent.class,
            { $pull: { students: studentId } },
            { new: true }
          ).exec();
        }

        // Add the student to the new class
        await ClassModel.findByIdAndUpdate(
          body.class,
          { $push: { students: studentId } },
          { new: true }
        ).exec();
      }

      const updatedStudent = await StudentModel.findByIdAndUpdate(
        studentId,
        { $set: body },
        { new: true }
      ).exec();

      if (!updatedStudent) {
        throw new Error("student.errors.student_not_found");
      }

      return updatedStudent;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("student.errors.failed_to_update_student");
    }
  }

  // Delete student by ID
  public async deleteById(studentId: string): Promise<void> {
    try {
      if (!studentId) {
        throw new Error("student.errors.student_id_required");
      }

      // Find the student
      const student = await StudentModel.findById(studentId).exec();

      if (!student) {
        throw new Error("student.errors.student_not_found");
      }

      // Remove the student from the class
      if (student.class) {
        await ClassModel.findByIdAndUpdate(
          student.class,
          { $pull: { students: studentId } },
          { new: true }
        ).exec();
      }

      const deletedStudent = await StudentModel.findByIdAndDelete(
        studentId
      ).exec();

      if (!deletedStudent) {
        throw new Error("student.errors.student_not_found");
      }
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("student.errors.failed_to_delete_student");
    }
  }
}

export default new StudentsService();
