
import { useDealsStore } from "../../store/useDealsStore";
import type { Deal } from "../../types/schemas";

interface DealsTableProps {
  onEdit: (deal: Deal) => void;
}

export default function DealsTable({ onEdit }: DealsTableProps) {
  const { deals, deleteDeal } = useDealsStore();

  if (deals.length === 0) {
    return <p className="p-4 text-gray-500">No deals yet.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-300 dark:border-gray-700">
        <thead className="bg-gray-100 dark:bg-gray-700">
          <tr>
            <th className="p-2 border">Client</th>
            <th className="p-2 border">Product</th>
            <th className="p-2 border">Stage</th>
            <th className="p-2 border">Created</th>
            <th className="p-2 border">Notes</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {deals.map((deal) => (
            <tr key={deal.id} className="border-t">
              <td className="p-2 border">{deal.clientName}</td>
              <td className="p-2 border">{deal.productName}</td>
              <td className="p-2 border">{deal.stage}</td>
              <td className="p-2 border">
                {deal.createdDate ? new Date(deal.createdDate).toLocaleDateString() : "-"}
              </td>
              <td className="p-2 border">{deal.notes || "-"}</td>
              <td className="p-2 border space-x-2">
                <button
                  onClick={() => onEdit(deal)}
                  className="px-2 py-1 bg-blue-500 text-white rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => deal.id && deleteDeal(deal.id)}
                  className="px-2 py-1 bg-red-500 text-white rounded"
                  disabled={!deal.id}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
