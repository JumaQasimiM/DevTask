type Status = "ACTIVE" | "COMPLETED" | "ON_HOLD";
type Priority = "HIGH" | "LOW" | "MEDIUM";

export interface Project {
  name: string;
  description: string;
  status: Status;
  priority: Priority;
  managerId: number;
  startDate: string;
  endDate: string;
}

// input type

type inputType = "text" | "number" | "date" | "password" | "email";

export interface InputProps {
  type: inputType;
  value: string;
  placeholder?: string;
  name: string;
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
