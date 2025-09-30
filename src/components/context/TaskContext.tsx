import React, {
  createContext,
  useContext,
  useState,
  useMemo,
  useEffect,
} from "react";
import type { Board, Task } from "../../types";

interface TaskContextProps {
  selectedBoardId: string | null;
  setSelectedBoardId: (id: string | null) => void;
  tasks: Task[];
  board: Board | undefined;
  createTask: (task: Task) => void;
  updateTask: (taskId: string, updated: Partial<Task>) => void;
  deleteTask: (taskId: string) => void;
}

const STORAGE_KEY = "boards";

const TaskContext = createContext<TaskContextProps | undefined>(undefined);

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [boards, setBoards] = useState<Board[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [selectedBoardId, setSelectedBoardId] = useState<string | null>(() => {
    const savedId = localStorage.getItem("selectedBoardId");
    return savedId || null;
  });

  // Persist boards & selectedBoardId to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(boards));
  }, [boards]);

  useEffect(() => {
    if (selectedBoardId)
      localStorage.setItem("selectedBoardId", selectedBoardId);
    else localStorage.removeItem("selectedBoardId");
  }, [selectedBoardId]);

  const getBoard = (id: string) => boards.find((b) => b.id === id);

  const board = useMemo(
    () => (selectedBoardId ? getBoard(selectedBoardId) : undefined),
    [selectedBoardId, getBoard]
  );
  const tasks = board?.tasks || [];

  // Task CRUD operations
  const createTask = (task: Task) => {
    if (!selectedBoardId) return;
    setBoards((prev) =>
      prev.map((b) =>
        b.id === selectedBoardId ? { ...b, tasks: [...b.tasks, task] } : b
      )
    );
  };

  const updateTask = (taskId: string, updated: Partial<Task>) => {
    if (!selectedBoardId) return;
    setBoards((prev) =>
      prev.map((b) =>
        b.id === selectedBoardId
          ? {
              ...b,
              tasks: b.tasks.map((t) =>
                t.id === taskId ? { ...t, ...updated } : t
              ),
            }
          : b
      )
    );
  };

  const deleteTask = (taskId: string) => {
    if (!selectedBoardId) return;
    setBoards((prev) =>
      prev.map((b) =>
        b.id === selectedBoardId
          ? { ...b, tasks: b.tasks.filter((t) => t.id !== taskId) }
          : b
      )
    );
  };

  return (
    <TaskContext.Provider
      value={{
        selectedBoardId,
        setSelectedBoardId,
        tasks,
        board,
        createTask,
        updateTask,
        deleteTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTaskContext = () => {
  const ctx = useContext(TaskContext);
  if (!ctx)
    throw new Error("useTaskContext must be used within a TaskProvider");
  return ctx;
};
