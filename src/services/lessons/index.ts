import { CreatePropsI, QueryParamsPropsI } from "./interface";
import { ILesson } from "../../interfaces/lesson";
import { TMeta } from "../../interfaces/meta";
import LessonModel from "../../models/lesson";

class LessonsService {
  // Get all lessons with pagination, search, and status filtering
  public async getAll({
    page,
    limit,
    search,
    status,
    startDate,
    dueDate,
    user,
  }: QueryParamsPropsI): Promise<{
    data: ILesson[];
    meta?: TMeta;
  }> {
    try {
      // Build the query object
      const query: any = {};

      // Add search criteria if provided
      if (search) {
        query.$or = [{ name: { $regex: search, $options: "i" } }];
      }

      // Add status filter if provided
      if (status) {
        query.status = status;
      }

      if (user?.role === "teacher") {
        query.teacher = user._id;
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
        // Fetch all lessons without pagination
        const data = await LessonModel.find(query)
          .populate("teacher", "fullName")
          .populate("class", "name")
          .populate("subject", "name")
          .exec();
        return { data };
      }

      // Pagination logic
      const skip = (page - 1) * limit;
      const data = await LessonModel.find(query)
        .populate("teacher", "fullName")
        .populate("class", "name")
        .populate("subject", "name")
        .skip(skip)
        .limit(limit)
        .exec();

      // Count the total number of items
      const total = await LessonModel.countDocuments(query).exec();

      return {
        data,
        meta: {
          total,
          skip,
          limit,
        },
      };
    } catch (error) {
      throw new Error("lesson.errors.failed_to_fetch_lessons");
    }
  }

  // Get lesson by ID
  public async getById(lessonId: string): Promise<ILesson> {
    try {
      if (!lessonId) {
        throw new Error("lesson.errors.lesson_id_required");
      }

      const data = await LessonModel.findById(lessonId)
        .populate("teacher", "fullName")
        .populate("class", "name")
        .populate("subject", "name")
        .exec();

      if (!data) {
        throw new Error("lesson.errors.lesson_not_found");
      }

      return data;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("lesson.errors.failed_to_fetch_lesson");
    }
  }

  // Create a new lesson
  public async create(body: CreatePropsI): Promise<ILesson> {
    try {
      // Check if name already exists
      const existingLesson = await LessonModel.findOne({
        name: body.name,
      });

      if (existingLesson) {
        throw new Error("lesson.errors.nameAlreadyExists");
      }

      // Create lesson
      const data = await LessonModel.create(body);

      return data;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("lesson.errors.failed_to_create_lesson");
    }
  }

  // Update lesson by ID
  public async updateById(
    lessonId: string,
    body: CreatePropsI
  ): Promise<ILesson> {
    try {
      if (!lessonId) {
        throw new Error("lesson.errors.lesson_id_required");
      }

      const updatedLesson = await LessonModel.findByIdAndUpdate(
        lessonId,
        { $set: body },
        { new: true }
      ).exec();

      if (!updatedLesson) {
        throw new Error("lesson.errors.lesson_not_found");
      }

      return updatedLesson;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("lesson.errors.failed_to_update_lesson");
    }
  }

  // Delete lesson by ID
  public async deleteById(lessonId: string): Promise<void> {
    try {
      if (!lessonId) {
        throw new Error("lesson.errors.lesson_id_required");
      }

      const deletedLesson = await LessonModel.findByIdAndDelete(
        lessonId
      ).exec();

      if (!deletedLesson) {
        throw new Error("lesson.errors.lesson_not_found");
      }
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("lesson.errors.failed_to_delete_lesson");
    }
  }
}

export default new LessonsService();
