import { useEffect, useState } from "react";
import { useDealsStore } from "../store/useDealsStore";
import { KanbanBoard } from "../components/KanbanView/KanbanBoard";
import { DealModal } from "../components/Modal/DealModal";
import DealsTable from "../components/TableView/DealsTable";
import type { Deal } from "../types/schemas";

export default function DealsPage() {
  const view = useDealsStore((s) => s.view);
  const setView = useDealsStore((s) => s.setView);
  const fetchDeals = useDealsStore((s) => s.fetchDeals);

  const { loading } = useDealsStore();

  const [openModal, setOpenModal] = useState(false);
  const [editingDeal, setEditingDeal] = useState<Deal | null>(null);

  useEffect(() => {
    fetchDeals();
  }, [fetchDeals]);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
        <h1 className="text-3xl font-bold text-gray-800">Deals</h1>
        <div className="flex flex-wrap gap-3">
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded-md shadow hover:bg-blue-700 transition"
            onClick={() => {
              setEditingDeal(null); // reset for create
              setOpenModal(true);
            }}
          >
            + New Deal
          </button>
          <button
            className={`px-4 py-2 rounded-md border ${
              view === "table"
                ? "bg-gray-200 border-gray-300 text-gray-800"
                : "bg-white border-gray-300 text-gray-600 hover:bg-gray-100"
            } transition`}
            onClick={() => setView("table")}
          >
            Table
          </button>
          <button
            className={`px-4 py-2 rounded-md border ${
              view === "kanban"
                ? "bg-gray-200 border-gray-300 text-gray-800"
                : "bg-white border-gray-300 text-gray-600 hover:bg-gray-100"
            } transition`}
            onClick={() => setView("kanban")}
          >
            Kanban
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="bg-white p-4 rounded-lg shadow-sm min-h-[300px]">
        {loading ? (
          <div className="flex justify-center items-center py-20 text-gray-500">
            Loading deals...
          </div>
        ) : view === "table" ? (
          <DealsTable
            onEdit={(deal) => {
              setEditingDeal(deal);
              setOpenModal(true);
            }}
          />
        ) : (
          <KanbanBoard />
        )}
      </main>

      {/* Modal */}
      <DealModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        editingDeal={editingDeal}
      />
    </div>
  );
}
