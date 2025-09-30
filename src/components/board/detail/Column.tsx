import { useDroppable } from "@dnd-kit/core";
import TaskCard from "./Task";
import type { Column as ColumnType, Task } from "../../../types";
import { EllipsisVertical, Plus } from "lucide-react";
import TaskForm from "../../forms/taskForm";
import { useState } from "react";

type ColumnProps = {
  column: ColumnType;
  tasks: Task[];
};

const COLOR_MAP = {
  "bg-violet": {
    bg: "bg-purple-50",
    pill: "bg-purple-200 text-purple-900",
    text: "text-purple-900",
    border_bg: "text-purple-900",
  },
  "bg-yellow": {
    bg: "bg-yellow-50",
    pill: "bg-yellow-200 text-yellow-900",
    text: "text-yellow-900",
    border_bg: "text-yellow-900",
  },
  "bg-green": {
    bg: "bg-green-50",
    pill: "bg-green-200 text-green-900",
    text: "text-green-900",
    border_bg: "text-green-900",
  },
};

const Column = ({ column, tasks }: ColumnProps) => {
  const [showTaskForm, setShowTaskForm] = useState(false);
  const { setNodeRef } = useDroppable({
    id: column.id,
  });
  const color = COLOR_MAP[column.color as keyof typeof COLOR_MAP];
  return (
    <>
      <div className={`flex w-80 flex-col rounded-xl p-4 ${color.bg}`}>
        <div className="flex items-center gap-2 mb-4">
          <span
            className={`px-3 py-1 rounded-lg font-semibold text-sm ${color.pill}`}
          >
            {column.title}
          </span>
          <span className="text-md font-medium text-gray-500">
            {tasks.length}
          </span>
          <span className="ml-auto flex gap-2 items-center">
            <EllipsisVertical className={`${color.text} cursor-pointer`} />
          </span>
        </div>
        <div ref={setNodeRef} className="flex flex-1 flex-col gap-4">
          <div
            className={`mt-2 border-1 border-dashed ${color.border_bg} py-2 rounded-2xl cursor-pointer bg-white`}
            onClick={() => setShowTaskForm(true)}
          >
            <span className="flex gap-2 items-start justify-start ml-2 pl-2 ">
              <Plus /> <p>New Page</p>
            </span>
          </div>
          {showTaskForm && (
            <TaskForm
              columnId={column.id}
              onClose={() => setShowTaskForm(false)}
            />
          )}
          {tasks.map((task) => {
            return <TaskCard key={task.id} task={task} />;
          })}
        </div>
      </div>
    </>
  );
};
export default Column;
