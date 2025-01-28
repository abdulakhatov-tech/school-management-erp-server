import { CreatePropsI, QueryParamsPropsI } from "./interface";
import { IAssignment } from "../../interfaces/assignment";
import AssignmentModel from "../../models/assignment";
import { TMeta } from "../../interfaces/meta";
import LessonModel from "../../models/lesson";

class AssignmentsService {
  // Get all assignments with pagination, search, and status filtering
  public async getAll({
    page,
    limit,
    search,
    lesson,
    startDate,
    dueDate,
  }: QueryParamsPropsI): Promise<{
    data: IAssignment[];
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

      // Handle startDate and dueDate filtering
      if (startDate && startDate.trim() !== "") {
        query.startDate = { $gte: new Date(startDate) };
      }
      if (dueDate && dueDate.trim() !== "") {
        query.dueDate = { $lte: new Date(dueDate) };
      }

      if (!page || !limit) {
        // Fetch all assignments without pagination
        const data = await AssignmentModel.find(query)
          .populate("lesson", "name")
          .exec();
        return { data };
      }

      // Pagination logic
      const skip = (page - 1) * limit;
      const data = await AssignmentModel.find(query)
        .populate("lesson", "name")
        .skip(skip)
        .limit(limit)
        .exec();

      // Count the total number of items
      const total = await AssignmentModel.countDocuments(query).exec();

      return {
        data,
        meta: {
          total,
          skip,
          limit,
        },
      };
    } catch (error) {
      throw new Error("assignment.errors.failed_to_fetch_assignments");
    }
  }

  // Get assignment by ID
  public async getById(assignmentId: string): Promise<IAssignment> {
    try {
      if (!assignmentId) {
        throw new Error("assignment.errors.assignment_id_required");
      }

      const data = await AssignmentModel.findById(assignmentId)
        .populate("lesson", "name")
        .exec();

      if (!data) {
        throw new Error("assignment.errors.assignment_not_found");
      }

      return data;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("assignment.errors.failed_to_fetch_assignment");
    }
  }

  // Create a new assignment
  public async create(body: CreatePropsI): Promise<IAssignment> {
    try {
      // Check if name already exists
      const existingAssignment = await AssignmentModel.findOne({
        name: body.name,
      });

      if (existingAssignment) {
        throw new Error("assignment.errors.nameAlreadyExists");
      }

      // Create assignment
      const data = await AssignmentModel.create(body);

      if (body.lesson) {
        await LessonModel.updateOne(
          { _id: body.lesson },
          { $push: { assignments: data._id } }
        );
      }

      return data;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("assignment.errors.failed_to_create_assignment");
    }
  }

  // Update assignment by ID
  public async updateById(
    assignmentId: string,
    body: CreatePropsI
  ): Promise<IAssignment> {
    try {
      if (!assignmentId) {
        throw new Error("assignment.errors.assignment_id_required");
      }

      const existingAssignment = await AssignmentModel.findById(
        assignmentId
      ).exec();

      if (!existingAssignment) {
        throw new Error("exam.errors.exam_not_found");
      }

      // If the exam's lesson changes, update the lesson's assignments field
      if (existingAssignment.lesson?.toString() !== body.lesson?.toString()) {
        // Remove the exam from the old lesson's assignments array
        if (existingAssignment.lesson) {
          await LessonModel.updateOne(
            { _id: existingAssignment.lesson },
            { $pull: { assignments: assignmentId } }
          );
        }

        // Add the exam to the new lesson's assignments array
        if (body.lesson) {
          await LessonModel.updateOne(
            { _id: body.lesson },
            { $push: { assignments: assignmentId } }
          );
        }
      }

      const updatedAssignment = await AssignmentModel.findByIdAndUpdate(
        assignmentId,
        { $set: body },
        { new: true }
      ).exec();

      if (!updatedAssignment) {
        throw new Error("assignment.errors.assignment_not_found");
      }

      return updatedAssignment;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("assignment.errors.failed_to_update_assignment");
    }
  }

  // Delete assignment by ID
  public async deleteById(assignmentId: string): Promise<void> {
    try {
      if (!assignmentId) {
        throw new Error("assignment.errors.assignment_id_required");
      }

      const deletedAssignment = await AssignmentModel.findByIdAndDelete(
        assignmentId
      ).exec();

      if (!deletedAssignment) {
        throw new Error("assignment.errors.assignment_not_found");
      }
      if (deletedAssignment.lesson) {
        await LessonModel.updateOne(
          { _id: deletedAssignment.lesson },
          { $pull: { exams: assignmentId } }
        );
      }
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("assignment.errors.failed_to_delete_assignment");
    }
  }
}

export default new AssignmentsService();
