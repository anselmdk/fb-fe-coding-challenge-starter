import { describe, expect, it } from "vitest";
import {
  buildPatch,
  getInitialState,
  validate,
} from "./IncidentUpsertModal.model";
import type { Incident } from "../../../../api";

const incident = {
  id: "i1",
  title: "Old title",
  description: "Old desc",
  severity: "Low",
  status: "Open",
  assigneeId: "u1",
  createdAt: "2026-01-01T10:00:00.000Z",
  updatedAt: "2026-01-01T10:00:00.000Z",
} as Incident;

describe("IncidentUpsertModal.model", () => {
  it("validate in create mode requires assignee and title length >= 3", () => {
    const state = {
      title: "ab",
      description: "",
      severity: "Medium",
      assigneeId: null,
      status: "Open",
    } as const;

    const res = validate("create", state);

    expect(res.titleError).toBe("Title must be at least 3 characters");
    expect(res.assigneeError).toBe("Assignee is required");
    expect(res.descriptionError).toBeNull();
  });

  it("buildPatch returns only changed fields and trims title", () => {
    const initial = getInitialState("edit", incident);
    const current = {
      ...initial,
      title: "  New title  ",
      severity: "High" as const,
    };

    const patch = buildPatch(initial, current);

    expect(patch).toEqual({ title: "New title", severity: "High" });
  });

  it("buildPatch returns empty object when nothing changed", () => {
    const initial = getInitialState("edit", incident);
    const patch = buildPatch(initial, initial);

    expect(patch).toEqual({});
  });
});
