export type TeamStatus = "ACTIVE" | "INACTIVE" | "ON_HOLD";

export type Team = {
  id: string;
  name: string;
  description: string;
  leaderId: string;
  memberIds: string[];
  projectIds: string[];
  status: TeamStatus;
  createdAt: string;
};
