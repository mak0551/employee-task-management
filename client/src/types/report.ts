export type ReportType = "completed" | "pending" | "employee";

export interface Report {
  id: number;
  title: string;
  assignedTo: {
    fullName: string;
  };
  priority: string;
  status: string;
  startDate: string;
  dueDate: string;
}
