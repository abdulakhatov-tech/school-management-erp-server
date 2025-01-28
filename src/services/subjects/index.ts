import { TMeta } from "../../interfaces/meta";
import { CreatePropsI, QueryParamsPropsI } from "./interface";
import { ISubject } from "../../interfaces/subject";
import SubjectModel from "../../models/subject";
import { TeacherModel } from "../../models/user";

class SubjectsService {
  // Get all subjects with pagination, search, and status filtering
  public async getAll({
    page,
    limit,
    search,
    status,
  }: QueryParamsPropsI): Promise<{
    data: ISubject[];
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

      if (!page || !limit) {
        // Fetch all subjects without pagination
        const data = await SubjectModel.find(query)
          .populate("teachers", "fullName")
          .exec();
        return { data };
      }

      // Pagination logic
      const skip = (page - 1) * limit;
      const data = await SubjectModel.find(query)
        .populate("teachers", "fullName")
        .skip(skip)
        .limit(limit)
        .exec();

      // Count the total number of items
      const total = await SubjectModel.countDocuments(query).exec();

      return {
        data,
        meta: {
          total,
          skip,
          limit,
        },
      };
    } catch (error) {
      throw new Error("subject.errors.failed_to_fetch_subjects");
    }
  }

  // Get subject by ID
  public async getById(subjectId: string): Promise<ISubject> {
    try {
      if (!subjectId) {
        throw new Error("subject.errors.subject_id_required");
      }

      const data = await SubjectModel.findById(subjectId)
        .populate("teachers", "fullName")
        .exec();

      if (!data) {
        throw new Error("subject.errors.subject_not_found");
      }

      return data;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("subject.errors.failed_to_fetch_subject");
    }
  }

  // Create a new subject
  public async create(body: CreatePropsI): Promise<ISubject> {
    try {
      // Check if name already exists
      const existingSubject = await SubjectModel.findOne({
        name: body.name,
      });

      if (existingSubject) {
        throw new Error("subject.errors.nameAlreadyExists");
      }

      // Create subject
      const data = await SubjectModel.create(body);

      return data;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("subject.errors.failed_to_create_subject");
    }
  }

  // Update subject by ID
  public async updateById(
    subjectId: string,
    body: CreatePropsI
  ): Promise<ISubject> {
    try {
      if (!subjectId) {
        throw new Error("subject.errors.subject_id_required");
      }

      const updatedSubject = await SubjectModel.findByIdAndUpdate(
        subjectId,
        { $set: body },
        { new: true }
      ).exec();

      if (!updatedSubject) {
        throw new Error("subject.errors.subject_not_found");
      }

      return updatedSubject;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("subject.errors.failed_to_update_subject");
    }
  }

  // Delete subject by ID
  public async deleteById(subjectId: string): Promise<void> {
    try {
      if (!subjectId) {
        throw new Error("subject.errors.subject_id_required");
      }

      const deletedSubject = await SubjectModel.findByIdAndDelete(
        subjectId
      ).exec();

      if (!deletedSubject) {
        throw new Error("subject.errors.subject_not_found");
      }
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("subject.errors.failed_to_delete_subject");
    }
  }
}

export default new SubjectsService();
