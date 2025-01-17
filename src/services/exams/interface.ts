export interface QueryParamsPropsI {
  page?: number;
  limit?: number;
  search?: string;
  lesson?: string;
}

export interface CreatePropsI {
  name: string;
  lesson: string;
  startTime: string;
  endTime: string;
}
