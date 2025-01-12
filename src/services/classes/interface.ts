export interface QueryParamsPropsI {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
}

export interface CreatePropsI {
  name: string;
  status: string;
  teacher: string;
  room: string;
  grade: string;
}
