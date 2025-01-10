export interface QueryParamsPropsI {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
}

export interface CreatePropsI {
  username: string;
  password: string;
  fullName: string;
  phoneNumber: string;
  email?: string;
  status: string;
  children: any[];
}
