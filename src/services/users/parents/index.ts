import { TMeta } from "../../../interfaces/meta";
import { IParent } from "../../../interfaces/user";
import { ParentModel, StudentModel } from "../../../models/user";
import { CreatePropsI, QueryParamsPropsI } from "./interface";

class ParentsService {
  // Get all parents with pagination, serach, and status filtering
  public async getAll({
    page,
    limit,
    search,
    status,
    startDate,
    dueDate,
  }: QueryParamsPropsI): Promise<{ data: IParent[]; meta?: TMeta }> {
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
        // Fetch all parents without pagination
        const data = await ParentModel.find(query).exec();
        return { data };
      }

      // Pagination logic
      const skip = (page - 1) * limit;
      const data = await ParentModel.find(query)
        .populate("children", "fullName")
        .skip(skip)
        .limit(limit)
        .exec();

      // Count the total number of items
      const total = await ParentModel.countDocuments(query).exec();

      return {
        data,
        meta: {
          total,
          skip,
          limit,
        },
      };
    } catch (error) {
      throw new Error("parent.errors.failed_to_fetch_parents");
    }
  }

  // Get Parent by ID
  public async getById(parentId: string): Promise<IParent> {
    try {
      if (!parentId) {
        throw new Error("parent.errors.parent_id_required");
      }

      const parent = await ParentModel.findById(parentId)
        .populate("children", "fullName")
        .exec();

      if (!parent) {
        throw new Error("parent.errors.parent_not_found");
      }

      return parent;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("parent.errors.failed_to_fetch_parent");
    }
  }

  // Create a new parent
  public async create(body: CreatePropsI): Promise<IParent> {
    try {
      // Check if username already exists
      const existingUser = await ParentModel.findOne({
        username: body.username,
      });

      if (existingUser) {
        throw new Error("users.errors.usernameAlreadyExists");
      }

      // Create parent
      const parent = await ParentModel.create(body);

      // Updating related student records
      if (body.children && body.children.length > 0) {
        await StudentModel.updateMany(
          { _id: { $in: body.children } },
          { parent: parent._id }
        );
      }

      return parent;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("parent.errors.failed_to_create_parent");
    }
  }

  // Update parent by ID
  public async updateById(
    parentId: string,
    body: CreatePropsI
  ): Promise<IParent> {
    try {
      if (!parentId) {
        throw new Error("parent.errors.parent_id_required");
      }

      const updatedParent = await ParentModel.findByIdAndUpdate(
        parentId,
        { $set: body },
        { new: true }
      ).exec();

      if (!updatedParent) {
        throw new Error("parent.errors.parent_not_found");
      }

      // Updating related student records
      if (body.children && body.children.length > 0) {
        await StudentModel.updateMany(
          { _id: { $in: body.children } },
          { parent: updatedParent._id }
        );
      }

      return updatedParent;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("parent.errors.failed_to_update_parent");
    }
  }

  // Delete parent by ID
  public async deleteById(parentId: string): Promise<void> {
    try {
      if (!parentId) {
        throw new Error("parent.errors.parent_id_required");
      }

      const deletedParent = await ParentModel.findByIdAndDelete(
        parentId
      ).exec();

      if (!deletedParent) {
        throw new Error("parent.errors.parent_not_found");
      }

      // Remove parent reference from students
      await StudentModel.updateMany(
        { parent: parentId },
        { $set: { parent: null } }
      );
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("parent.errors.failed_to_delete_parent");
    }
  }
}

export default new ParentsService();
