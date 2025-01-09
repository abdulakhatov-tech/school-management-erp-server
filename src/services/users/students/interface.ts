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
  gender: string;
  birthday: string;
  address: string;
  profilePhoto: string;
  email?: string;
  class: string;
}
