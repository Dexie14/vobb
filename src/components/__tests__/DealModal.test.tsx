import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DealModal } from "../Modal/DealModal";
import type { Deal } from "../../types/schemas";

import { describe, vi, beforeEach, it, expect } from "vitest";
vi.mock("../../store/useDealsStore", () => {
  return {
    useDealsStore: vi.fn(),
  };
});
import { useDealsStore as mockedUseDealsStore } from "../../store/useDealsStore";

describe("DealModal", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    return;
  });

  it("calls addDeal on submit when creating", async () => {
    const addDeal = vi.fn().mockResolvedValue(undefined);
    (mockedUseDealsStore as any).mockImplementation((selector: any) =>
      selector({ addDeal, updateDeal: vi.fn() })
    );

    render(<DealModal open={true} onClose={() => {}} editingDeal={null} />);

    // Fill required fields: choose client and product (modal uses hardcoded clients/products)
    // Select client
    await userEvent.selectOptions(screen.getByLabelText(/Client/i), "c1");
    // Select product
    await userEvent.selectOptions(screen.getByLabelText(/Product/i), "p1");
    // Click Save
    await userEvent.click(screen.getByRole("button", { name: /Save/i }));

    await waitFor(() => {
      expect(addDeal).toHaveBeenCalled();
      // ensure it was called with an object that has productId/clientId
      const arg = addDeal.mock.calls[0][0];
      expect(arg.clientId).toBeDefined();
      expect(arg.productId).toBeDefined();
    });
  });

  it("calls updateDeal with existing id when editing", async () => {
    const updateDeal = vi.fn().mockResolvedValue(undefined);
    (mockedUseDealsStore as any).mockImplementation((selector: any) =>
      selector({ addDeal: vi.fn(), updateDeal })
    );

    const editingDeal: Deal = {
      id: "d_edit",
      clientId: "c_1",
      clientName: "Client A",
      productId: "p1",
      productName: "Product A",
      stage: "Lead Generated",
      createdDate: new Date().toISOString(),
      notes: "old",
    };

    render(
      <DealModal open={true} onClose={() => {}} editingDeal={editingDeal} />
    );

    // change notes
    await userEvent.type(screen.getByLabelText(/Notes/i), " updated");
    await userEvent.click(screen.getByRole("button", { name: /Save/i }));

    await waitFor(() => {
      expect(updateDeal).toHaveBeenCalledTimes(1);
      // first arg should be id
      expect(updateDeal.mock.calls[0][0]).toBe("d_edit");
      // second arg should be an object (merged)
      const payload = updateDeal.mock.calls[0][1];
      expect(payload).toMatchObject(
        expect.objectContaining({ notes: expect.stringContaining("updated") })
      );
    });
  });
});
