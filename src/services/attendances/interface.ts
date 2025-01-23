export interface QueryParamsPropsI {
  page?: number;
  limit?: number;
  search?: string;
  lesson?: string;
  class?: string;
  startDate?: string;
  dueDate?: string;
}

export interface CreatePropsI {
  date: string;
  present: boolean;
  late: boolean;
  minutesLate: number;
  student: string;
  lesson: string;
  class: string;
}
