import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import IncidentFilters from "./IncidentFilters";
import type { IncidentFiltersState } from "./IncidentFilters";

describe("IncidentFilters", () => {
  it("calls onChange when user types title and selects status", async () => {
    const user = userEvent.setup();

    const value: IncidentFiltersState = {
      status: "",
      severity: "",
      assigneeId: "",
      title: "",
    };

    const onChange = vi.fn();

    render(
      <IncidentFilters
        value={value}
        onChange={onChange}
        statusOptions={[
          { value: "", label: "All statuses" },
          { value: "Open", label: "Open" },
        ]}
        severityOptions={[{ value: "", label: "All severities" }]}
        assigneeOptions={[{ value: "", label: "All assignees" }]}
      />,
    );

    await user.type(screen.getByPlaceholderText("Search title…"), "timeout");
    expect(onChange).toHaveBeenCalled();

    await user.selectOptions(screen.getAllByRole("combobox")[0], "Open");
    expect(onChange).toHaveBeenCalled();
  });

  it("clear all resets to empty filters", async () => {
    const user = userEvent.setup();

    const value: IncidentFiltersState = {
      status: "Open",
      severity: "",
      assigneeId: "",
      title: "abc",
    };

    const onChange = vi.fn();

    render(
      <IncidentFilters
        value={value}
        onChange={onChange}
        statusOptions={[
          { value: "", label: "All statuses" },
          { value: "Open", label: "Open" },
        ]}
        severityOptions={[{ value: "", label: "All severities" }]}
        assigneeOptions={[{ value: "", label: "All assignees" }]}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Clear all" }));

    expect(onChange).toHaveBeenCalledWith({
      status: "",
      severity: "",
      assigneeId: "",
      title: "",
    });
  });
});
