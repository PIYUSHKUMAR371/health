
export type DashboardRole = "patient" | "doctor" | "family";

export type DashboardSection = {
  id: string;
  title: string;
  description: string;
  href: string;
};

export interface DashboardSummary {
  role: DashboardRole;
  title: string;
  description: string;
  sections: DashboardSection[];
}
