export interface Employee {
  id: number;
  fullName: string;
  email: string;
  department: string;
  designation: string;
  role: "ADMIN" | "EMPLOYEE";
}