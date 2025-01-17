export interface QueryParamsPropsI {
  page?: number;
  limit?: number;
  search?: string;
  lesson?: string;
  startDate?: string;
  dueDate?: string;
}

export interface CreatePropsI {
  name: string;
  lesson: string;
  startDate: string;
  dueDate: string;
}
