import EventModel from "../../models/event";
import { TMeta } from "../../interfaces/meta";
import { IEvent } from "../../interfaces/event";
import { CreatePropsI, QueryParamsPropsI } from "./interface";

class EventsService {
  // Get all events with pagination, search, and status filtering
  public async getAll({
    page,
    limit,
    search,
    status,
    startDate,
    dueDate,
    date,
  }: QueryParamsPropsI): Promise<{
    data: IEvent[];
    meta?: TMeta;
  }> {
    try {
      // Build the query object
      const query: any = {};

      // Add search criteria if provided
      if (search) {
        query.$or = [{ name: { $regex: search, $options: "i" } }];
      }

      // Add status filter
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

      if (date) {
        query.createdAt = {
          $lte: new Date(date),
        };
      }

      if (!page || !limit) {
        // Fetch all events without pagination
        const data = await EventModel.find(query)
          .populate("class", "name")
          .populate("createdBy", "fullName role")
          .exec();
        return { data };
      }

      // Pagination logic
      const skip = (page - 1) * limit;
      const data = await EventModel.find(query)
        .populate("class", "name")
        .populate("createdBy", "fullName role")
        .skip(skip)
        .limit(limit)
        .exec();

      // Count the total number of items
      const total = await EventModel.countDocuments(query).exec();

      return {
        data,
        meta: {
          total,
          skip,
          limit,
        },
      };
    } catch (error) {
      throw new Error("event.errors.failed_to_fetch_events");
    }
  }

  // Get event by ID
  public async getById(eventId: string): Promise<IEvent> {
    try {
      if (!eventId) {
        throw new Error("event.errors.event_id_required");
      }

      const event = await EventModel.findById(eventId)
        .populate("class", "name")
        .populate("createdBy", "fullName role")
        .exec();

      if (!event) {
        throw new Error("event.errors.event_not_found");
      }

      return event;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("event.errors.failed_to_fetch_event");
    }
  }

  // Create a new event
  public async create(body: CreatePropsI): Promise<IEvent> {
    try {
      // Create event
      const data = await EventModel.create(body);

      return data;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("event.errors.failed_to_create_event");
    }
  }

  // Update event by ID
  public async updateById(
    eventId: string,
    body: CreatePropsI
  ): Promise<IEvent> {
    try {
      if (!eventId) {
        throw new Error("event.errors.event_id_required");
      }

      const updatedEvent = await EventModel.findByIdAndUpdate(
        eventId,
        { $set: body },
        { new: true }
      ).exec();

      if (!updatedEvent) {
        throw new Error("event.errors.event_not_found");
      }

      return updatedEvent;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("event.errors.failed_to_update_event");
    }
  }

  // Delete event by ID
  public async deleteById(eventId: string): Promise<void> {
    try {
      if (!eventId) {
        throw new Error("event.errors.event_id_required");
      }

      const deletedEvent = await EventModel.findByIdAndDelete(eventId).exec();

      if (!deletedEvent) {
        throw new Error("event.errors.event_not_found");
      }
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("event.errors.failed_to_delete_event");
    }
  }
}

export default new EventsService();
