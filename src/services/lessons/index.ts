import { CreatePropsI, QueryParamsPropsI } from "./interface";
import { ILesson } from "../../interfaces/lesson";
import { TMeta } from "../../interfaces/meta";
import LessonModel from "../../models/lesson";
import { TeacherModel } from "../../models/user";
import ClassModel from "../../models/class";
import SubjectModel from "../../models/subject";

class LessonsService {
  // Get all lessons with pagination, search, and status filtering
  public async getAll({
    page,
    limit,
    search,
    status,
    startDate,
    dueDate,
    class: ClassN,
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

      if (ClassN && ClassN !== "all") {
        query.class = ClassN;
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

  // Get class Lessons
  public async getByClassId(classId: string): Promise<ILesson[]> {
    try {
      if (!classId) {
        throw new Error("lesson.errors.class_id_required");
      }

      const data = await LessonModel.find({ class: classId })
        .populate("teacher", "fullName")
        .populate("class", "name")
        .populate("subject", "name")
        .exec();

      if (!data) {
        throw new Error("lesson.errors.lessons_not_found_for_class");
      }

      return data;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("lesson.errors.failed_to_fetch_lessons");
    }
  }

  // Get teacher Lessons
  public async getByTeacherId(
    teacherId: string,
    { date }: { date?: string }
  ): Promise<ILesson[]> {
    try {
      if (!teacherId) {
        throw new Error("lesson.errors.teacher_id_required");
      }

      const query: any = { teacher: teacherId };

      if (date) {
        query.createdAt = {
          $lte: new Date(date),
        };
      }

      const data = await LessonModel.find(query)
        .populate("teacher", "fullName")
        .populate("class", "name")
        .populate("subject", "name")
        .exec();

      if (!data) {
        throw new Error("lesson.errors.lessons_not_found_for_teacher");
      }

      return data;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("lesson.errors.failed_to_fetch_lessons");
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

      if (body.class) {
        await ClassModel.findByIdAndUpdate(
          body.class,
          { $push: { lessons: data._id } },
          { new: true }
        ).exec();
      }

      if (body.teacher) {
        await TeacherModel.findByIdAndUpdate(
          body.teacher,
          { $push: { lessons: data._id } },
          { new: true }
        ).exec();
      }

      if (body.subject) {
        // Add the lesson to the subject's lessons field
        await SubjectModel.findByIdAndUpdate(
          body.subject, // The subject ID passed in the body
          { $push: { lessons: data._id } }, // Push the new lesson ID to the lessons array
          { new: true }
        ).exec();
      }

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

      // Find the existing lesson
      const existingLesson = await LessonModel.findById(lessonId).exec();

      if (!existingLesson) {
        throw new Error("lesson.errors.lesson_not_found");
      }

      if (body.subject && body.subject !== String(existingLesson.subject)) {
        // Remove the lesson from the previous subject
        if (existingLesson.subject) {
          await SubjectModel.findByIdAndUpdate(
            existingLesson.subject,
            { $pull: { lessons: lessonId } },
            { new: true }
          ).exec();
        }

        // Add the lesson to the new subject
        await SubjectModel.findByIdAndUpdate(
          body.subject, // The new subject ID
          { $push: { lessons: lessonId } }, // Add the lesson ID to the new subject
          { new: true }
        ).exec();
      }

      if (body.class && body.class !== String(existingLesson.class)) {
        // Remove the lesson from the previous class
        if (existingLesson.class) {
          await ClassModel.findByIdAndUpdate(
            existingLesson.class,
            { $pull: { lessons: lessonId } },
            { new: true }
          ).exec();
        }

        // Add the lesson to the new class
        await ClassModel.findByIdAndUpdate(
          body.class,
          { $push: { lessons: lessonId } },
          { new: true }
        ).exec();
      }

      // Update the teacher's lessons if the teacher has changed
      if (body.teacher && body.teacher !== String(existingLesson.teacher)) {
        // Remove the lesson from the previous teacher
        if (existingLesson.teacher) {
          await TeacherModel.findByIdAndUpdate(
            existingLesson.teacher,
            { $pull: { lessons: lessonId } },
            { new: true }
          ).exec();
        }

        // Add the lesson to the new teacher
        await TeacherModel.findByIdAndUpdate(
          body.teacher,
          { $push: { lessons: lessonId } },
          { new: true }
        ).exec();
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

      // Find the lesson
      const lesson = await LessonModel.findById(lessonId).exec();

      if (!lesson) {
        throw new Error("lesson.errors.lesson_not_found");
      }

      if (lesson.subject) {
        await SubjectModel.findByIdAndUpdate(
          lesson.subject, // The subject ID
          { $pull: { lessons: lessonId } }, // Remove the lesson ID from the subject's lessons array
          { new: true }
        ).exec();
      }

      if (lesson.class) {
        await ClassModel.findByIdAndUpdate(
          lesson.class,
          { $pull: { lessons: lessonId } },
          { new: true }
        ).exec();
      }

      // Remove the lesson from the teacher's lessons array
      if (lesson.teacher) {
        await TeacherModel.findByIdAndUpdate(
          lesson.teacher,
          { $pull: { lessons: lessonId } },
          { new: true }
        ).exec();
      }

      // Delete the lesson
      await LessonModel.findByIdAndDelete(lessonId).exec();
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("lesson.errors.failed_to_delete_lesson");
    }
  }
}

export default new LessonsService();
