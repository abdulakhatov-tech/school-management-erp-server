import { TMeta } from "../../interfaces/meta";
import AnnouncementModel from "../../models/announcement";
import { IAnnouncement } from "../../interfaces/announcement";
import { CreatePropsI, QueryParamsPropsI } from "./interface";

class AnnouncementsService {
  // Get all announcements with pagination, search, and status filtering
  public async getAll({
    page,
    limit,
    search,
    status,
    startDate,
    dueDate,
    date,
    class: ClassN,
  }: QueryParamsPropsI): Promise<{
    data: IAnnouncement[];
    meta?: TMeta;
  }> {
    try {
      // Build the query object
      const query: any = {};

      // Add search criteria if provided
      if (search) {
        query.$or = [{ name: { $regex: search, $options: "i" } }];
      }

      // Add lesson filter
      if (status) {
        query.status = status;
      }

      if (ClassN && ClassN !== "all") {
        console.log(ClassN);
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

      if (date) {
        query.createdAt = {
          $lte: new Date(date),
        };
      }

      if (!page || !limit) {
        // Fetch all announcements without pagination
        const data = await AnnouncementModel.find(query)
          .populate("class", "name")
          .populate("createdBy", "fullName role")
          .exec();
        return { data };
      }

      // Pagination logic
      const skip = (page - 1) * limit;
      const data = await AnnouncementModel.find(query)
        .populate("class", "name")
        .populate("createdBy", "fullName role")
        .skip(skip)
        .limit(limit)
        .exec();

      // Count the total number of items
      const total = await AnnouncementModel.countDocuments(query).exec();

      return {
        data,
        meta: {
          total,
          skip,
          limit,
        },
      };
    } catch (error) {
      throw new Error("announcement.errors.failed_to_fetch_announcements");
    }
  }

  // Get Announcement by ID
  public async getById(announcementId: string): Promise<IAnnouncement> {
    try {
      if (!announcementId) {
        throw new Error("announcement.errors.announcement_id_required");
      }

      const announcement = await AnnouncementModel.findById(announcementId)
        .populate("class", "name")
        .populate("createdBy", "fullName role")
        .exec();

      if (!announcement) {
        throw new Error("announcement.errors.announcement_not_found");
      }

      return announcement;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("announcement.errors.failed_to_fetch_announcement");
    }
  }

  // Create a new announcement
  public async create(body: CreatePropsI): Promise<IAnnouncement> {
    try {
      // Create announcement
      const data = await AnnouncementModel.create(body);

      return data;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("announcement.errors.failed_to_create_announcement");
    }
  }

  // Update announcement by ID
  public async updateById(
    announcementId: string,
    body: CreatePropsI
  ): Promise<IAnnouncement> {
    try {
      if (!announcementId) {
        throw new Error("announcement.errors.announcement_id_required");
      }

      const updatedAnnouncement = await AnnouncementModel.findByIdAndUpdate(
        announcementId,
        { $set: body },
        { new: true }
      ).exec();

      if (!updatedAnnouncement) {
        throw new Error("announcement.errors.announcement_not_found");
      }

      return updatedAnnouncement;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("announcement.errors.failed_to_update_announcement");
    }
  }

  // Delete announcement by ID
  public async deleteById(announcementId: string): Promise<void> {
    try {
      if (!announcementId) {
        throw new Error("announcement.errors.announcement_id_required");
      }

      const deletedAnnouncement = await AnnouncementModel.findByIdAndDelete(
        announcementId
      ).exec();

      if (!deletedAnnouncement) {
        throw new Error("announcement.errors.announcement_not_found");
      }
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("announcement.errors.failed_to_delete_announcement");
    }
  }
}

export default new AnnouncementsService();
