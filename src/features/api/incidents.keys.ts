export const incidentQueryKeys = {
  incidents: ["incidents"] as const,
  incident: (id: string) => ["incidents", id] as const,
  users: ["users"] as const,
};
