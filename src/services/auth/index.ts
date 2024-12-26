import jwt from "jsonwebtoken";
import { Model } from "mongoose";

import {
  IAdmin,
  IParent,
  IStudent,
  ITeacher,
  TUser,
} from "../../interfaces/user";
import {
  AdminModel,
  ParentModel,
  StudentModel,
  TeacherModel,
} from "../../models/user";
import { AuthBodyPropsI, AuthResponse, JwtPayload } from "./interface";
import { SESSION_EXPIRATION_RULES } from "../../config/session-expiration";

class AuthService {
  public async authenticateUser(body: AuthBodyPropsI): Promise<AuthResponse> {
    const { username, password, sessionType } = body;

    const user = await this.findUserByUsername(username);

    // Expiration duration dynamically based on session type and user role
    const expiresIn = this.getExpirationDuration(user.role, sessionType);

    const token = this.generateJwtToken(user, expiresIn);

    return {
      token,
      user,
    };
  }

  private async findUserByUsername(username: string): Promise<TUser> {
    for (const model of this.allUserModels()) {
      const user = await (model as Model<TUser>).findOne({ username });

      if (user) {
        return user;
      }
    }

    throw new Error("auth.errors.userNotFound");
  }

  private generateJwtToken(user: TUser, expiresIn: string): string {
    const jwtSecret = process.env.JWT_SECRET || "crm-secret";

    if (!jwtSecret) {
      throw new Error("auth.errors.jwtSecretMissing");
    }

    const payload: JwtPayload = {
      userId: user._id,
      role: user.role,
    };

    return jwt.sign(payload, jwtSecret, {
      expiresIn,
    });
  }

  private getExpirationDuration(role: string, sessionType?: string): string {
    if (sessionType) {
      // Custom sessionType overrides role-based logic
      return (
        SESSION_EXPIRATION_RULES[sessionType] ||
        SESSION_EXPIRATION_RULES.default
      );
    }

    // Fallback to role-based expiration if no sessionType is provided
    return SESSION_EXPIRATION_RULES[role] || SESSION_EXPIRATION_RULES.default;
  }

  private allUserModels(): Array<
    Model<IAdmin> | Model<ITeacher> | Model<IStudent> | Model<IParent>
  > {
    return [AdminModel, TeacherModel, StudentModel, ParentModel];
  }
}

export default new AuthService();
