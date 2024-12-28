import { TMeta } from "../../../interfaces/meta";
import { IAdmin } from "../../../interfaces/user";
import { AdminModel } from "../../../models/user";
import { QueryParamsPropsI } from "./interface";

class AdminsService {
  // Get all admins with pagination, search, and status filtering
  public async getAll({
    page,
    limit,
    search,
    status,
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
}

export default new AdminsService();
