export interface IWorker {
  id: number;
  name: string;
  email: string;
  role: string;
  department: string;
  salary: number;
  employmentDate: string;
  status: "active" | "not active" | string;
}
