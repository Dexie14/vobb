import {
  DragDropContext,
  Droppable,
  Draggable,
} from "@hello-pangea/dnd";
import type { DropResult } from "@hello-pangea/dnd";
import { useDealsStore } from "../../store/useDealsStore";
import { STAGES } from "../../constant";

export const KanbanBoard = () => {
  const { deals, updateDeal } = useDealsStore();

  if (!Array.isArray(deals)) {
    return <div className="p-4 text-center text-gray-500">Loading deals...</div>;
  }

  const grouped = STAGES.map((stage) => ({
    id: stage,
    items: deals.filter((d) => d.stage === stage),
  }));

  const onDragEnd = async (result: DropResult) => {
    if (!result.destination) return;
    const sourceStage = result.source.droppableId;
    const destStage = result.destination.droppableId;
    const dealId = result.draggableId;
    if (sourceStage === destStage) return;
    await updateDeal(dealId, { stage: destStage as typeof STAGES[number] });
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex gap-4 overflow-x-auto py-2">
        {grouped.map((col) => (
          <Droppable droppableId={col.id} key={col.id}>
            {(provided, snapshot) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className={`min-w-[280px] bg-gray-50 dark:bg-gray-900 p-3 rounded-xl flex flex-col transition-all
                  ${snapshot.isDraggingOver ? "bg-blue-50 dark:bg-blue-900" : ""}`}
              >
                <h3 className="font-semibold text-gray-700 dark:text-gray-200 mb-3 sticky top-0 bg-gray-50 dark:bg-gray-900 z-10">
                  {col.id} ({col.items.length})
                </h3>
                <div className="flex flex-col gap-3 overflow-y-auto max-h-[70vh]">
                  {col.items.map((deal, idx) => (
                    <Draggable
                      draggableId={deal.id ?? `deal-${idx}`}
                      index={idx}
                      key={deal.id ?? `deal-${idx}`}
                    >
                      {(prov, snapshot) => (
                        <div
                          ref={prov.innerRef}
                          {...prov.draggableProps}
                          {...prov.dragHandleProps}
                          className={`bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg p-4 transition-all
                            ${snapshot.isDragging ? "scale-105 shadow-2xl" : ""}`}
                        >
                          <div className="font-medium text-gray-800 dark:text-gray-100 mb-1">
                            {deal.productName}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {deal.clientName}
                          </div>
                          {deal.notes && (
                            <div className="mt-2 text-xs text-gray-400 dark:text-gray-500 line-clamp-2">
                              {deal.notes}
                            </div>
                          )}
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
};
