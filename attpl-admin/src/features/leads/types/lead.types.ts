export type LeadStatus =
  | "NEW"
  | "CONTACTED"
  | "QUALIFIED"
  | "PROPOSAL"
  | "NEGOTIATION"
  | "WON"
  | "LOST";

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email?: string;

  source: string;
  department: string;

  status: LeadStatus;

  owner?: string;
  assignedTo?: string;

  tags?: string[];
  notes?: string[];

  createdAt: string;
}