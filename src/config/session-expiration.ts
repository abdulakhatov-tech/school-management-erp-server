export const SESSION_EXPIRATION_RULES: Record<string, string> = {
  // User roles with session duration rules
  admin: "12h",
  teacher: "8h",
  student: "4h",
  parent: "6h",

  // Specific session types
  rememberMe: "7d",
  default: "1d",
};
