export type ProjectStatus =
  | "PLANNING"
  | "ACTIVE"
  | "ON_HOLD"
  | "COMPLETED"
  | "CANCELLED";

export type ProjectPriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  category: string;
  technologies: string[];
  startDate: string;
  dueDate: string;
  ManagerId: string;
  memberIds: string[];
  progress: number;
}

// input type

type inputType = "text" | "number" | "date" | "password" | "email";

export interface InputProps {
  type: inputType;
  value: string;
  placeholder?: string;
  name: string;
  lableStyle: string;
  label: string;
  id: string;
  style?: string;
  onChange: (value: string) => void;
}

// Select type

type selectType = "multiple" | "single";
export interface SelectProps {
  id: string;
  name: string;
  value: string | string[];
  label: string;
  type: selectType;
  style?: string;
  lableStyle?: string;
  options: {
    label: string;
    value: string;
  }[];
  onChange: (value: string | string[]) => void;
}
