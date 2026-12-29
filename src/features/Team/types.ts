export type UserRole = "Admin" | "Manager" | "User";
export interface Team {
  name: string;
  email: string;
  role: UserRole;
  avator: string | "";
}
