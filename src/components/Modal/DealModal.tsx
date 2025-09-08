import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { dealSchema, type Deal } from "../../types/schemas";
import { useDealsStore } from "../../store/useDealsStore";
import { useEffect, useState } from "react";

interface DealModalProps {
  open: boolean;
  onClose: () => void;
  editingDeal?: Deal | null;
}

export function DealModal({ open, onClose, editingDeal }: DealModalProps) {
  const { addDeal, updateDeal } = useDealsStore();

  const [products, setProducts] = useState<{ id: string; name: string }[]>([]);
  const [clients, setClients] = useState<{ id: string; name: string }[]>([]);

  useEffect(() => {
    setProducts([
      { id: "p1", name: "Product A" },
      { id: "p2", name: "Product B" },
    ]);
    setClients([
      { id: "c1", name: "Client A" },
      { id: "c2", name: "Client B" },
    ]);
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<Deal>({
    resolver: zodResolver(dealSchema),
    defaultValues: editingDeal || {
      id: "",
      clientId: "",
      clientName: "",
      productId: "",
      productName: "",
      stage: "Lead Generated",
      createdDate: new Date().toISOString(),
      notes: "",
    },
  });

  useEffect(() => {
    reset(
      editingDeal || {
        id: "",
        clientId: "",
        clientName: "",
        productId: "",
        productName: "",
        stage: "Lead Generated",
        createdDate: new Date().toISOString(),
        notes: "",
      }
    );
  }, [editingDeal, reset]);

  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (values: Deal) => {
    setSubmitting(true);
    try {
      if (editingDeal && editingDeal.id) {
        await updateDeal(editingDeal.id, {
          ...editingDeal,
          ...values,
          id: editingDeal.id,
        });
      } else {
        await addDeal({
          ...values,
          id: crypto.randomUUID(),
          createdDate: new Date().toISOString(),
        } as Deal);
      }
      onClose();
    } catch (e) {
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50 animate-fade-in">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-md shadow-xl transform transition-transform duration-300 scale-100">
        <h2 className="text-xl font-semibold mb-5 text-gray-800 dark:text-gray-100">
          {editingDeal ? "Edit Deal" : "New Deal"}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Client */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
              Client
            </label>
            <select
              {...register("clientId")}
              className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none dark:bg-gray-700 dark:text-gray-100"
              onChange={(e) => {
                const selected = clients.find((c) => c.id === e.target.value);
                if (selected) {
                  reset((prev) => ({
                    ...prev,
                    clientId: selected.id,
                    clientName: selected.name,
                  }));
                }
              }}
            >
              <option value="">Select client</option>
              {clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            {errors.clientId && (
              <p className="text-red-500 text-sm mt-1">
                {errors.clientId.message}
              </p>
            )}
          </div>

          {/* Product */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
              Product
            </label>
            <select
              {...register("productId")}
              className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none dark:bg-gray-700 dark:text-gray-100"
              onChange={(e) => {
                const selected = products.find((p) => p.id === e.target.value);
                if (selected) {
                  reset((prev) => ({
                    ...prev,
                    productId: selected.id,
                    productName: selected.name,
                  }));
                }
              }}
            >
              <option value="">Select product</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            {errors.productId && (
              <p className="text-red-500 text-sm mt-1">
                {errors.productId.message}
              </p>
            )}
          </div>

          {/* Stage */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
              Stage
            </label>
            <select
              {...register("stage")}
              className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none dark:bg-gray-700 dark:text-gray-100"
            >
              {[
                "Lead Generated",
                "Contacted",
                "Application Submitted",
                "Application Under Review",
                "Deal Finalized",
                "Payment Confirmed",
                "Completed",
                "Lost",
              ].map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Notes */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
              Notes
            </label>
            <textarea
              {...register("notes")}
              rows={4}
              className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none dark:bg-gray-700 dark:text-gray-100"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 text-gray-800 dark:text-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className={`px-4 py-2 rounded-lg text-white ${
                submitting
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {submitting ? "Saving..." : editingDeal ? "Update" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
