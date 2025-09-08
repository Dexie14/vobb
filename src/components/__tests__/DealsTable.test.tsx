import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import DealsTable from "../TableView/DealsTable";
import type { Deal } from "../../types/schemas";
import { beforeEach, describe, expect, it, vi } from "vitest";
vi.mock("../../store/useDealsStore", () => {
  return {
    useDealsStore: vi.fn(),
  };
});

import { useDealsStore as mockedUseDealsStore } from "../../store/useDealsStore";

describe("DealsTable", () => {
  const makeDeal = (overrides?: Partial<Deal>): Deal => ({
    id: "d_1",
    clientId: "c_1",
    clientName: "Acme Corp",
    productId: "p_1",
    productName: "Solar Kit Basic",
    stage: "Lead Generated",
    createdDate: "2025-08-10T10:00:00.000Z",
    notes: "Initial contact",
    ...overrides,
  });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders deals and calls onEdit when Edit clicked and deleteDeal on delete", async () => {
    const deal = makeDeal();
    const deleteDeal = vi.fn();
    // mock store to return deals + deleteDeal
    (mockedUseDealsStore as any).mockImplementation((selector: any) => {
      // simple selector evaluation by key name
      const s = {
        deals: [deal],
        deleteDeal,
      };
      return selector(s);
    });

    const onEdit = vi.fn();
    render(<DealsTable onEdit={onEdit} />);

    expect(screen.getByText("Acme Corp")).toBeInTheDocument();
    expect(screen.getByText("Solar Kit Basic")).toBeInTheDocument();

    // click edit
    await userEvent.click(screen.getByRole("button", { name: /Edit/i }));
    expect(onEdit).toHaveBeenCalledTimes(1);
    // click delete
    await userEvent.click(screen.getByRole("button", { name: /Delete/i }));
    expect(deleteDeal).toHaveBeenCalledWith("d_1");
  });
});
