import ExamModel from "../../models/exam";
import { IExam } from "../../interfaces/exam";
import { TMeta } from "../../interfaces/meta";
import { CreatePropsI, QueryParamsPropsI } from "./interface";
import LessonModel from "../../models/lesson";

class ExamsService {
  // Get all exams with pagination, search, and status filtering
  public async getAll({
    page,
    limit,
    search,
    lesson,
  }: QueryParamsPropsI): Promise<{
    data: IExam[];
    meta?: TMeta;
  }> {
    try {
      // Build the query object
      const query: any = {};

      // Add search criteria if provided
      if (search) {
        query.$or = [{ name: { $regex: search, $options: "i" } }];
      }

      // Add lesson filter if provided and not "all"
      if (lesson && lesson !== "all") {
        query.lesson = lesson;
      }

      if (!page || !limit) {
        // Fetch all exams without pagination
        const data = await ExamModel.find(query)
          .populate("lesson", "name")
          .exec();
        return { data };
      }

      // Pagination logic
      const skip = (page - 1) * limit;
      const data = await ExamModel.find(query)
        .populate("lesson", "name")
        .skip(skip)
        .limit(limit)
        .exec();

      // Count the total number of items
      const total = await ExamModel.countDocuments(query).exec();

      return {
        data,
        meta: {
          total,
          skip,
          limit,
        },
      };
    } catch (error) {
      throw new Error("exam.errors.failed_to_fetch_exams");
    }
  }

  // Get exam by ID
  public async getById(examId: string): Promise<IExam> {
    try {
      if (!examId) {
        throw new Error("exam.errors.exam_id_required");
      }

      const data = await ExamModel.findById(examId)
        .populate("lesson", "name")
        .exec();

      if (!data) {
        throw new Error("exam.errors.exam_not_found");
      }

      return data;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("exam.errors.failed_to_fetch_exam");
    }
  }

  // Create a new exam
  public async create(body: CreatePropsI): Promise<IExam> {
    try {
      // Check if name already exists
      const existingExam = await ExamModel.findOne({
        name: body.name,
      });

      if (existingExam) {
        throw new Error("exam.errors.nameAlreadyExists");
      }

      // Create exam
      const data = await ExamModel.create(body);

      if (body.lesson) {
        await LessonModel.updateOne(
          { _id: body.lesson },
          { $push: { exams: data._id } }
        );
      }

      return data;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("exam.errors.failed_to_create_exam");
    }
  }

  // Update exam by ID
  public async updateById(examId: string, body: CreatePropsI): Promise<IExam> {
    try {
      if (!examId) {
        throw new Error("exam.errors.exam_id_required");
      }

      const existingExam = await ExamModel.findById(examId).exec();

      if (!existingExam) {
        throw new Error("exam.errors.exam_not_found");
      }

      // If the exam's lesson changes, update the lesson's exams field
      if (existingExam.lesson?.toString() !== body.lesson?.toString()) {
        // Remove the exam from the old lesson's exams array
        if (existingExam.lesson) {
          await LessonModel.updateOne(
            { _id: existingExam.lesson },
            { $pull: { exams: examId } }
          );
        }

        // Add the exam to the new lesson's exams array
        if (body.lesson) {
          await LessonModel.updateOne(
            { _id: body.lesson },
            { $push: { exams: examId } }
          );
        }
      }

      const updatedExam = await ExamModel.findByIdAndUpdate(
        examId,
        { $set: body },
        { new: true }
      ).exec();

      if (!updatedExam) {
        throw new Error("exam.errors.exam_not_found");
      }

      return updatedExam;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("exam.errors.failed_to_update_exam");
    }
  }

  // Delete exam by ID
  public async deleteById(examId: string): Promise<void> {
    try {
      if (!examId) {
        throw new Error("exam.errors.exam_id_required");
      }

      const deletedExam = await ExamModel.findByIdAndDelete(examId).exec();

      if (!deletedExam) {
        throw new Error("exam.errors.exam_not_found");
      }

      if (deletedExam.lesson) {
        await LessonModel.updateOne(
          { _id: deletedExam.lesson },
          { $pull: { exams: examId } }
        );
      }
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("exam.errors.failed_to_delete_exam");
    }
  }
}

export default new ExamsService();
