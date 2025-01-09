import { IClass } from "../../interfaces/class";
import { TMeta } from "../../interfaces/meta";
import ClassModel from "../../models/class";
import { QueryParamsPropsI } from "./interface";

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
        const data = await ClassModel.find(query).exec();
        return { data };
      }

      // Pagination logic
      const skip = (page - 1) * limit;
      const data = await ClassModel.find(query).skip(skip).limit(limit).exec();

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
}

export default new ClassesService();
