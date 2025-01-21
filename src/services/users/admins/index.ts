import { TMeta } from "../../../interfaces/meta";
import { IAdmin } from "../../../interfaces/user";
import { AdminModel } from "../../../models/user";
import { CreatePropsI, QueryParamsPropsI } from "./interface";

class AdminsService {
  // Get all admins with pagination, search, and status filtering
  public async getAll({
    page,
    limit,
    search,
    status,
    startDate,
    dueDate,
  }: QueryParamsPropsI): Promise<{
    data: IAdmin[];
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

      if (!page || !limit) {
        // Fetch all admins without pagination
        const data = await AdminModel.find(query).exec();
        return { data };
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

      // Pagination logic
      const skip = (page - 1) * limit;
      const data = await AdminModel.find(query).skip(skip).limit(limit).exec();

      // Count the total number of items
      const total = await AdminModel.countDocuments(query).exec();

      return {
        data,
        meta: {
          total,
          skip,
          limit,
        },
      };
    } catch (error) {
      throw new Error("admin.errors.failed_to_fetch_admins");
    }
  }

  // Get admin by ID
  public async getById(adminId: string): Promise<IAdmin> {
    try {
      if (!adminId) {
        throw new Error("admin.errors.admin_id_required");
      }

      const admin = await AdminModel.findById(adminId).exec();

      if (!admin) {
        throw new Error("admin.errors.admin_not_found");
      }

      return admin;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("admin.errors.failed_to_fetch_admin");
    }
  }

  // Create a new admin
  public async create(body: CreatePropsI): Promise<IAdmin> {
    try {
      // Check if username already exists
      const existingUser = await AdminModel.findOne({
        username: body.username,
      });

      if (existingUser) {
        throw new Error("users.errors.usernameAlreadyExists");
      }

      // Create admin
      const admin = await AdminModel.create(body);

      return admin;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("admin.errors.failed_to_create_admin");
    }
  }

  // Update admin by ID
  public async updateById(
    adminId: string,
    body: CreatePropsI
  ): Promise<IAdmin> {
    try {
      if (!adminId) {
        throw new Error("admin.errors.admin_id_required");
      }

      const updatedAdmin = await AdminModel.findByIdAndUpdate(
        adminId,
        { $set: body },
        { new: true }
      ).exec();

      if (!updatedAdmin) {
        throw new Error("admin.errors.admin_not_found");
      }

      return updatedAdmin;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("admin.errors.failed_to_update_admin");
    }
  }

  // Delete admin by ID
  public async deleteById(adminId: string): Promise<void> {
    try {
      if (!adminId) {
        throw new Error("admin.errors.admin_id_required");
      }

      const deletedAdmin = await AdminModel.findByIdAndDelete(adminId).exec();

      if (!deletedAdmin) {
        throw new Error("admin.errors.admin_not_found");
      }
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("admin.errors.failed_to_delete_admin");
    }
  }
}

export default new AdminsService();
