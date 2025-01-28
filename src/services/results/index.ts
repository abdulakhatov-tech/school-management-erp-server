import { TMeta } from "../../interfaces/meta";
import ResultModel from "../../models/result";
import { IResult } from "../../interfaces/result";
import { CreatePropsI, QueryParamsPropsI } from "./interface";
import { StudentModel } from "../../models/user";
import AssignmentModel from "../../models/assignment";
import ExamModel from "../../models/exam";

class ResultsService {
  // Get all results with pagination, search, and status filtering
  public async getAll({
    page,
    limit,
    search,
    class: classId,
    startDate,
    dueDate,
    type,
  }: QueryParamsPropsI): Promise<{
    data: IResult[];
    meta?: TMeta;
  }> {
    try {
      // Build the query object
      const query: any = {};

      // Add search criteria if provided
      if (search) {
        query.$or = [
          { "exam.name": { $regex: search, $options: "i" } },
          { "assignment.name": { $regex: search, $options: "i" } },
        ];
      }

      // Add class filter if provided
      if (classId && classId !== "all") {
        query.class = classId;
      }

      // Add type filter if provided
      if (type && type !== "all") {
        if (type === "exam") {
          query.exam = { $ne: null }; // Filter for results with exam not null
        } else if (type === "assignment") {
          query.assignment = { $ne: null }; // Filter for results with assignment not null
        }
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
        // Fetch all results without pagination
        const data = await ResultModel.find(query)
          .populate("student", "fullName")
          .populate("exam", "name")
          .populate("assignment", "name")
          .populate("class", "name")
          .exec();
        return { data };
      }

      // Pagination logic
      const skip = (page - 1) * limit;
      const data = await ResultModel.find(query)
        .populate("student", "fullName")
        .populate("exam", "name")
        .populate("assignment", "name")
        .populate("class", "name")
        .skip(skip)
        .limit(limit)
        .exec();

      // Count the total number of items
      const total = await ResultModel.countDocuments(query).exec();

      return {
        data,
        meta: {
          total,
          skip,
          limit,
        },
      };
    } catch (error) {
      throw new Error("result.errors.failed_to_fetch_results");
    }
  }

  // Get result by ID
  public async getById(resultId: string): Promise<IResult> {
    try {
      if (!resultId) {
        throw new Error("result.errors.result_id_required");
      }

      const data = await ResultModel.findById(resultId)
        .populate("student", "fullName")
        .populate("exam", "name")
        .populate("assignment", "name")
        .populate("class", "name")
        .exec();

      if (!data) {
        throw new Error("result.errors.result_not_found");
      }

      return data;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("result.errors.failed_to_fetch_result");
    }
  }

  // Create a new result
  public async create(body: CreatePropsI): Promise<IResult> {
    try {
      // Create result
      const data = await ResultModel.create(body);

      if (body.assignment) {
        await AssignmentModel.updateOne(
          { _id: body.assignment },
          { $push: { results: data._id } }
        );
      }

      if (body.exam) {
        await ExamModel.updateOne(
          { _id: body.exam },
          { $push: { results: data._id } }
        );
      }

      if (body.student) {
        await StudentModel.updateOne(
          { _id: body.student },
          { $push: { results: data._id } }
        );
      }

      return data;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("result.errors.failed_to_create_result");
    }
  }

  // Update result by ID
  public async updateById(
    resultId: string,
    body: CreatePropsI
  ): Promise<IResult> {
    try {
      if (!resultId) {
        throw new Error("result.errors.result_id_required");
      }

      // Find the existing result
      const existingResult = await ResultModel.findById(resultId).exec();

      if (!existingResult) {
        throw new Error("result.errors.result_not_found");
      }

      if (existingResult.exam?.toString() !== body.exam?.toString()) {
        // Remove result from the old exam's results array
        if (existingResult.exam) {
          await ExamModel.updateOne(
            { _id: existingResult.exam },
            { $pull: { results: resultId } }
          );
        }

        // Add result to the new exam's results array
        if (body.exam) {
          await ExamModel.updateOne(
            { _id: body.exam },
            { $push: { results: resultId } }
          );
        }
      }

      if (
        existingResult.assignment?.toString() !== body.assignment?.toString()
      ) {
        // Remove result from the old assignment's results array
        if (existingResult.assignment) {
          await AssignmentModel.updateOne(
            { _id: existingResult.assignment },
            { $pull: { results: resultId } }
          );
        }

        // Add result to the new assignment's results array
        if (body.assignment) {
          await AssignmentModel.updateOne(
            { _id: body.assignment },
            { $push: { results: resultId } }
          );
        }
      }

      if (existingResult.student.toString() !== body.student.toString()) {
        // Remove result from the old student's results array
        await StudentModel.updateOne(
          { _id: existingResult.student },
          { $pull: { results: resultId } }
        );

        // Add result to the new student's results array
        await StudentModel.updateOne(
          { _id: body.student },
          { $push: { results: resultId } }
        );
      }

      const updatedResult = await ResultModel.findByIdAndUpdate(
        resultId,
        { $set: body },
        { new: true }
      ).exec();

      if (!updatedResult) {
        throw new Error("result.errors.result_not_found");
      }

      return updatedResult;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("result.errors.failed_to_update_result");
    }
  }

  // Delete result by ID
  public async deleteById(resultId: string): Promise<void> {
    try {
      if (!resultId) {
        throw new Error("result.errors.result_id_required");
      }

      const deletedResult = await ResultModel.findByIdAndDelete(
        resultId
      ).exec();

      if (!deletedResult) {
        throw new Error("result.errors.result_not_found");
      }

      if (deletedResult.exam) {
        await ExamModel.updateOne(
          { _id: deletedResult.exam },
          { $pull: { results: resultId } }
        );
      }

      if (deletedResult.assignment) {
        await AssignmentModel.updateOne(
          { _id: deletedResult.assignment },
          { $pull: { results: resultId } }
        );
      }

      if (deletedResult.student) {
        await StudentModel.updateOne(
          { _id: deletedResult.student },
          { $pull: { results: resultId } }
        );
      }
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("result.errors.failed_to_delete_result");
    }
  }
}

export default new ResultsService();
