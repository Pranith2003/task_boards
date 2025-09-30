export type TaskStatus = "TODO" | "IN_PROGRESS" | "DONE";
export type priority = "LOW" | "MEDIUM" | "HIGH";

export type Task = {
  id: string;
  status: TaskStatus;
  title: string;
  description: string;
  createdBy: string;
  dueDate?: string;
  priority: priority;
  order?: number;
};

export type Column = {
  id: TaskStatus;
  title: string;
  color: string;
};

export type Board = {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  status: string;
  tags?: string[];
  tasks: Task[];
};
