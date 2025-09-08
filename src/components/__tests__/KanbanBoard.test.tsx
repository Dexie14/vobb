import { render, screen } from "@testing-library/react";
import { KanbanBoard } from "../KanbanView/KanbanBoard";

import { beforeEach, describe, expect, it, vi } from "vitest";
vi.mock("../../store/useDealsStore", () => {
  return {
    useDealsStore: vi.fn(),
  };
});
import { useDealsStore as mockedUseDealsStore } from "../../store/useDealsStore";

describe("KanbanBoard", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    return;
  });

  it("renders columns and deal cards", () => {
    const deals = [
      {
        id: "d1",
        clientId: "c_1",
        clientName: "Acme",
        productId: "p_1",
        productName: "Solar",
        stage: "Lead Generated",
        createdDate: "",
        notes: "",
      },
      {
        id: "d2",
        clientId: "c_2",
        clientName: "Beta",
        productId: "p_2",
        productName: "Mini",
        stage: "Contacted",
        createdDate: "",
        notes: "",
      },
    ];
    const updateDeal = vi.fn();
    (mockedUseDealsStore as any).mockImplementation((selector: any) =>
      selector({ deals, updateDeal })
    );

    render(<KanbanBoard />);

    // check column headings from STAGES are present (pick 2 expected headings)
    expect(screen.getByText(/Lead Generated/i)).toBeInTheDocument();
    expect(screen.getByText(/Contacted/i)).toBeInTheDocument();

    // cards should show productName / clientName
    expect(screen.getByText("Solar")).toBeInTheDocument();
    expect(screen.getByText("Acme")).toBeInTheDocument();
    expect(screen.getByText("Mini")).toBeInTheDocument();
  });
});
