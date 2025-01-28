export interface QueryParamsPropsI {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  startDate?: string;
  dueDate?: string;
  date?: string
}

export interface CreatePropsI {
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  class?: string;
  status: "pending" | "approved" | "rejected" | "finished";
  createdBy: string;
  createdByModel: "admin" | "super-admin" | "teacher";
}
