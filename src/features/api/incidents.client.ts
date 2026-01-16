import type { Incident, User } from "../../api";

type ApiErrorBody = { error?: string };

const fetchJson = async <T>(url: string, init?: RequestInit): Promise<T> => {
  const res = await fetch(url, init);

  if (!res.ok) {
    let message = `Request failed: ${res.status} ${res.statusText}`;

    try {
      const body = (await res.json()) as ApiErrorBody;
      if (body?.error) message = body.error;
    } catch {
      // ignore
    }

    throw new Error(message);
  }

  return (await res.json()) as T;
};

const fetchNoJson = async (url: string, init?: RequestInit): Promise<void> => {
  const res = await fetch(url, init);

  if (!res.ok) {
    let message = `Request failed: ${res.status} ${res.statusText}`;

    try {
      const body = (await res.json()) as ApiErrorBody;
      if (body?.error) message = body.error;
    } catch {
      // ignore
    }

    throw new Error(message);
  }
};

export type CreateIncidentPayload = {
  title: string;
  description: string;
  severity: Incident["severity"];
  assigneeId: string | null;
};

export type UpdateIncidentArgs = {
  id: string;
  patch: Partial<
    Pick<
      Incident,
      "status" | "assigneeId" | "title" | "description" | "severity"
    >
  >;
};

export const incidentApi = {
  listIncidents: async (): Promise<Incident[]> => {
    return fetchJson<Incident[]>("/api/incidents");
  },

  listUsers: async (): Promise<User[]> => {
    return fetchJson<User[]>("/api/users");
  },

  createIncident: async (payload: CreateIncidentPayload): Promise<Incident> => {
    return fetchJson<Incident>("/api/incidents", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  },

  updateIncident: async (args: UpdateIncidentArgs): Promise<Incident> => {
    const { id, patch } = args;

    return fetchJson<Incident>(`/api/incidents/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
  },

  deleteIncident: async (id: string): Promise<void> => {
    return fetchNoJson(`/api/incidents/${id}`, { method: "DELETE" });
  },
};
