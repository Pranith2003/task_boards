import { useDraggable } from "@dnd-kit/core";
import { type Task } from "../../../types";

type TaskCardProps = {
  task: Task;
};

const TaskCard = ({ task }: TaskCardProps) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id,
  });

  const style = transform
    ? {
        transform: `translate(${transform.x}px, ${transform.y}px)`,
      }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={style}
      className="cursor-grab rounded-md border text-left border-neutral-200 bg-white p-3 shadow-sm hover:shadow-md transition-shadow duration-200"
    >
      {/* Title and Priority */}
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-medium text-neutral-900 text-sm leading-tight">
          {task.title}
        </h3>
        <span className="text-xs text-neutral-500 font-medium">
          {task.priority.toLocaleLowerCase()}
        </span>
      </div>

      {/* Description */}
      {task.description && (
        <p className="text-sm text-neutral-700 mb-3 line-clamp-3 h-40">
          {task.description}
        </p>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between text-xs text-neutral-500 border-t border-neutral-100 pt-2">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-neutral-300 text-xs font-medium text-neutral-600">
            {task.createdBy[0]}
          </span>
          <span>{task.createdBy}</span>
        </div>
        {task.dueDate && <span className="text-red-400">{task.dueDate}</span>}
      </div>
    </div>
  );
};

export default TaskCard;
