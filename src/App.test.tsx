import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithProviders } from "./test/testUtils";
import App from "./App";

describe("App", () => {
  it("renders the app title", () => {
    renderWithProviders(<App />);

    expect(
      screen.getByRole("heading", {
        name: "Team Incident Dashboard - Starter Project",
      }),
    ).toBeInTheDocument();
  });
});
