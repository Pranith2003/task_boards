import { useState } from "react";
import type { Task, Column as ColumnType } from "../../../types";
import Column from "./Column";
import { DndContext, type DragEndEvent } from "@dnd-kit/core";
import useLocalStorage from "../../../hooks/useLocalStorage";

const COLUMNS: ColumnType[] = [
  { id: "TODO", title: "To Do", color: "bg-violet" },
  { id: "IN_PROGRESS", title: "In Progress", color: "bg-yellow" },
  { id: "DONE", title: "Done", color: "bg-green" },
];

const Index = () => {
  const { tasks: initial_tasks } = useLocalStorage();
  const [tasks, setTasks] = useState<Task[]>(initial_tasks);

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (!over) return;

    const taskId = active.id as string;
    const newStatus = over.id as Task["status"];

    setTasks(() =>
      tasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              status: newStatus,
            }
          : task
      )
    );
  }

  return (
    <div className="min-w-full">
      <div className="flex gap-8 items-start">
        <DndContext onDragEnd={handleDragEnd}>
          {COLUMNS.map((column) => {
            return (
              <Column
                key={column.id}
                column={column}
                tasks={tasks.filter((task) => task.status === column.id)}
              />
            );
          })}
        </DndContext>
      </div>
    </div>
  );
};

export default Index;
