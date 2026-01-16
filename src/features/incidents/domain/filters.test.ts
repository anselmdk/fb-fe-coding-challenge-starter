import { describe, expect, it } from "vitest";
import { applyIncidentFilters, UNASSIGNED_VALUE } from "./filters";
import type { Incident } from "../../../api";

const baseIncident = (patch: Partial<Incident>): Incident =>
  ({
    id: "1",
    title: "DB timeout",
    description: "",
    status: "Open",
    severity: "Medium",
    assigneeId: null,
    createdAt: "2026-01-01T10:00:00.000Z",
    updatedAt: "2026-01-01T10:00:00.000Z",
    statusHistory: [],
    ...patch,
  }) as Incident;

describe("applyIncidentFilters", () => {
  it("filters by status and severity together", () => {
    const incidents = [
      baseIncident({ id: "1", status: "Open", severity: "Low" }),
      baseIncident({ id: "2", status: "Resolved", severity: "Low" }),
      baseIncident({ id: "3", status: "Open", severity: "High" }),
    ];

    const result = applyIncidentFilters(incidents, {
      status: "Open",
      severity: "Low",
      assigneeId: "",
      title: "",
    });

    expect(result.map((i) => i.id)).toEqual(["1"]);
  });

  it("filters unassigned correctly", () => {
    const incidents = [
      baseIncident({ id: "1", assigneeId: null }),
      baseIncident({ id: "2", assigneeId: "u1" }),
    ];

    const result = applyIncidentFilters(incidents, {
      status: "",
      severity: "",
      assigneeId: UNASSIGNED_VALUE,
      title: "",
    });

    expect(result.map((i) => i.id)).toEqual(["1"]);
  });

  it("filters by title case-insensitively and trims query", () => {
    const incidents = [
      baseIncident({ id: "1", title: "Database Connection Timeout" }),
      baseIncident({ id: "2", title: "UI glitch" }),
    ];

    const result = applyIncidentFilters(incidents, {
      status: "",
      severity: "",
      assigneeId: "",
      title: "  timeout ",
    });

    expect(result.map((i) => i.id)).toEqual(["1"]);
  });
});
