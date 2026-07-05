export interface Task {
  id: number;
  title: string;
  description: string;

  priority: "LOW" | "MEDIUM" | "HIGH";

  status: "PENDING" | "IN_PROGRESS" | "COMPLETED";

  startDate: string;

  dueDate: string;

  attachment?: string;

  assignedTo: {
    id: number;
    fullName: string;
  };
}