import create from "zustand";
import { persist } from "zustand/middleware";
import type { Deal } from "../types/schemas";
import api from "../api/client";

interface State {
  deals: Deal[];
  loading: boolean;
  view: "table" | "kanban";
  columnPrefs: Record<string, boolean>;
  cardPrefs: Record<string, boolean>;
  darkMode: boolean;

  fetchDeals: () => Promise<void>;
  addDeal: (payload: Omit<Deal, "id">) => Promise<void>;
  updateDeal: (id: string, patch: Partial<Deal>) => Promise<void>;
  deleteDeal: (id: string) => Promise<void>;
  setView: (v: "table" | "kanban") => void;
  setColumnPref: (k: string, v: boolean) => void;
  setCardPref: (k: string, v: boolean) => void;
  setDarkMode: (v: boolean) => void;
}

export const useDealsStore = create<State>()(
  persist(
    (set) => ({
      deals: [],
      loading: false,
      view: "kanban",
      columnPrefs: {
        clientName: true,
        productName: true,
        stage: true,
        createdDate: true,
      },
      cardPrefs: {
        clientName: true,
        productName: true,
        createdDate: true,
      },
      darkMode: false,

      fetchDeals: async () => {
        set({ loading: true });
        try {
          const dealsRes = await api.get("/deals");
          set({ deals: dealsRes.data });
        } catch (e) {
          console.error(e);
        } finally {
          set({ loading: false });
        }
      },

      addDeal: async (payload) => {
        const res = await api.post("/deals", payload);
        set((s) => ({ deals: [res.data, ...s.deals] }));
      },

      updateDeal: async (id, patch) => {
        const res = await api.patch(`/deals/${id}`, patch);
        set((s) => ({
          deals: s.deals.map((d) => (d.id === id ? res.data : d)),
        }));
      },

      deleteDeal: async (id) => {
        await api.delete(`/deals/${id}`);
        set((s) => ({ deals: s.deals.filter((d) => d.id !== id) }));
      },

      setView: (v) => set({ view: v }),
      setColumnPref: (k, v) =>
        set((s) => ({ columnPrefs: { ...s.columnPrefs, [k]: v } })),
      setCardPref: (k, v) =>
        set((s) => ({ cardPrefs: { ...s.cardPrefs, [k]: v } })),
      setDarkMode: (v) => set({ darkMode: v }),
    }),
    {
      name: "vobb-deals-storage",
      getStorage: () => sessionStorage,
    }
  )
);
