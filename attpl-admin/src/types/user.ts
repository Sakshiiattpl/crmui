export interface User {
  id: string;
  name: string;
  email: string;

  role: string;
  department?: string;

  isActive: boolean;

  createdAt: string;
  updatedAt: string;
}