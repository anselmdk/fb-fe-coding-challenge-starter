import { describe, expect, it } from "vitest";
import {
  buildAssigneeOptions,
  buildSeverityOptions,
  buildStatusOptions,
} from "./options";
import { UNASSIGNED_VALUE } from "./filters";
import type { Incident, User } from "../../../api";

describe("options builders", () => {
  it("buildStatusOptions returns unique sorted statuses with 'All statuses' first", () => {
    const incidents = [
      { status: "Resolved" },
      { status: "Open" },
      { status: "Open" },
      { status: "In Progress" },
    ] as Incident[];

    const opts = buildStatusOptions(incidents);

    expect(opts[0]).toEqual({ value: "", label: "All statuses" });
    expect(opts.map((o) => o.value)).toEqual([
      "",
      "In Progress",
      "Open",
      "Resolved",
    ]);
  });

  it("buildSeverityOptions returns unique sorted severities with 'All severities' first", () => {
    const incidents = [
      { severity: "High" },
      { severity: "Low" },
      { severity: "Low" },
    ] as Incident[];

    const opts = buildSeverityOptions(incidents);

    expect(opts[0]).toEqual({ value: "", label: "All severities" });
    expect(opts.map((o) => o.value)).toEqual(["", "High", "Low"]);
  });

  it("buildAssigneeOptions contains All + Unassigned and sorts users by name", () => {
    const users = [
      { id: "2", name: "Zed" },
      { id: "1", name: "Alice" },
    ] as User[];

    const opts = buildAssigneeOptions(users);

    expect(opts[0]).toEqual({ value: "", label: "All assignees" });
    expect(opts[1]).toEqual({ value: UNASSIGNED_VALUE, label: "Unassigned" });

    expect(opts.slice(2)).toEqual([
      { value: "1", label: "Alice" },
      { value: "2", label: "Zed" },
    ]);
  });
});
