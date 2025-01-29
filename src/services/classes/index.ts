import { CreatePropsI, QueryParamsPropsI } from "./interface";
import { IClass } from "../../interfaces/class";
import { TMeta } from "../../interfaces/meta";
import ClassModel from "../../models/class";

class ClassesService {
  // Get all classes with pagination, search, and status filtering
  public async getAll({
    page,
    limit,
    search,
    status,
  }: QueryParamsPropsI): Promise<{
    data: IClass[];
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
        // Fetch all classes without pagination
        const data = await ClassModel.find(query)
          .populate("teacher", "fullName")
          .populate("room", "name")
          .exec();
        return { data };
      }

      // Pagination logic
      const skip = (page - 1) * limit;
      const data = await ClassModel.find(query)
        .populate("teacher", "fullName")
        .populate("room", "name")
        .skip(skip)
        .limit(limit)
        .exec();

      // Count the total number of items
      const total = await ClassModel.countDocuments(query).exec();

      return {
        data,
        meta: {
          total,
          skip,
          limit,
        },
      };
    } catch (error) {
      throw new Error("class.errors.failed_to_fetch_classes");
    }
  }

  // Get class by ID
  public async getById(classId: string): Promise<IClass> {
    try {
      if (!classId) {
        throw new Error("class.errors.class_id_required");
      }

      const data = await ClassModel.findById(classId)
        .populate("teacher", "fullName")
        .populate("room", "name")
        .populate("students", "fullName")
        .exec();

      if (!data) {
        throw new Error("class.errors.class_not_found");
      }

      return data;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("class.errors.failed_to_fetch_class");
    }
  }

  // Create a new class
  public async create(body: CreatePropsI): Promise<IClass> {
    try {
      // Check if name already exists
      const existingClass = await ClassModel.findOne({
        name: body.name,
      });

      if (existingClass) {
        throw new Error("class.errors.nameAlreadyExists");
      }

      // Create class
      const data = await ClassModel.create(body);

      return data;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("class.errors.failed_to_create_class");
    }
  }

  // Update class by ID
  public async updateById(
    classId: string,
    body: CreatePropsI
  ): Promise<IClass> {
    try {
      if (!classId) {
        throw new Error("class.errors.class_id_required");
      }

      const updatedClass = await ClassModel.findByIdAndUpdate(
        classId,
        { $set: body },
        { new: true }
      ).exec();

      if (!updatedClass) {
        throw new Error("class.errors.class_not_found");
      }

      return updatedClass;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("class.errors.failed_to_update_class");
    }
  }

  // Delete class by ID
  public async deleteById(classId: string): Promise<void> {
    try {
      if (!classId) {
        throw new Error("class.errors.class_id_required");
      }

      const deletedClass = await ClassModel.findByIdAndDelete(classId).exec();

      if (!deletedClass) {
        throw new Error("class.errors.class_not_found");
      }
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("class.errors.failed_to_delete_class");
    }
  }
}

export default new ClassesService();
