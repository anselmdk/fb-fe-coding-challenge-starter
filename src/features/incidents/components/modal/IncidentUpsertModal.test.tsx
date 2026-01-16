import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import IncidentUpsertModal from "./IncidentUpsertModal";
import type { User } from "../../../../api";

const users: User[] = [
  { id: "u1", name: "Alice" } as User,
  { id: "u2", name: "Bob" } as User,
];

describe("IncidentUpsertModal", () => {
  it("does not allow submit in create mode until required fields are valid", async () => {
    const user = userEvent.setup();

    const onCreate = vi.fn();
    const onClose = vi.fn();

    render(
      <IncidentUpsertModal
        isOpen
        mode="create"
        users={users}
        isSubmitting={false}
        errorMessage={null}
        onClose={onClose}
        onCreate={onCreate}
        onUpdate={vi.fn()}
      />,
    );

    expect(screen.getByRole("button", { name: "Add incident" })).toBeDisabled();

    await user.type(
      screen.getByRole("textbox", { name: /title/i }),
      "DB timeout",
    );

    expect(screen.getByRole("button", { name: "Add incident" })).toBeDisabled();

    await user.selectOptions(
      screen.getByRole("combobox", { name: /assignee/i }),
      "u1",
    );

    expect(screen.getByRole("button", { name: "Add incident" })).toBeEnabled();

    await user.click(screen.getByRole("button", { name: "Add incident" }));

    expect(onCreate).toHaveBeenCalledWith({
      title: "DB timeout",
      description: "",
      severity: "Medium",
      assigneeId: "u1",
    });
  });
});
