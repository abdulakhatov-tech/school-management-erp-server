export interface QueryParamsPropsI {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  startDate?: string;
  dueDate?: string;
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
