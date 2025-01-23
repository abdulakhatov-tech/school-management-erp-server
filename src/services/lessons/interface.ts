export interface QueryParamsPropsI {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  startDate?: string;
  dueDate?: string;
  user?: {
    _id: string;
    role: "admin" | "super-admin" | "teacher";
  };
}

export interface CreatePropsI {
  name: string;
  class: string;
  teacher: string;
  subject: string;
  day: string;
  startTime: string;
  endTime: string;
}
