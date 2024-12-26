import { TUser } from "../../interfaces/user";

export interface AuthBodyPropsI {
  username: string;
  password: string;
  sessionType?: string;
}

export interface AuthResponse {
  token: string;
  user: TUser;
}

export interface JwtPayload {
  userId: string;
  role: string;
}
