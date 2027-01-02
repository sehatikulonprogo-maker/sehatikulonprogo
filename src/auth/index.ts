export type {
  Audience,
  AuthenticatedRole,
  AuthContext,
  AuthUserRecord,
  Role,
  SessionUser,
} from "./types";

export { hashPassword, verifyPassword } from "./password";
export { findUserByEmail, findUserById } from "./mock-users";
export {
  SESSION_COOKIE_NAME,
  createSession,
  destroySession,
  getAuthContext,
  getSession,
} from "./session";
export {
  ROLE_PERMISSIONS,
  canAccessAudience,
  getPermissionsForRole,
  hasPermission,
  hasRole,
  type Permission,
} from "./rbac";
export {
  requireAuthApi,
  requirePagePermission,
  requirePageRole,
  requirePageSession,
  requirePermissionApi,
  requireRoleApi,
  type ApiGuardResult,
} from "./guards";
