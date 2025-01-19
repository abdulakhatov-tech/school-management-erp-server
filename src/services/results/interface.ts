export interface QueryParamsPropsI {
  page?: number;
  limit?: number;
  search?: string;
  startDate?: string;
  dueDate?: string;
  class?: string;
  type?: string;
}

export interface CreatePropsI {
  score: number;
  description: string;
  student: string;
  exam?: string;
  assignment?: string;
}
