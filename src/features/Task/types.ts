export type taskStatsus =
  | "PLANNING"
  | "ACTIVE"
  | "ON_HOLD"
  | "COMPLETED"
  | "CANCELLED";

export type taskPriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: taskStatsus;
  priority: taskPriority;
  assignedTo: string;
  dueDate: string;
  createdAt: string;
}
