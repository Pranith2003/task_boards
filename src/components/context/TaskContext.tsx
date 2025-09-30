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
  boards: Board[];
  setBoards: React.Dispatch<React.SetStateAction<Board[]>>;
  createBoard: (board: Board) => void;
  updateBoard: (id: string, updated: Partial<Board>) => void;
  deleteBoard: (id: string) => void;
  getBoard: (id: string) => Board | undefined;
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
    [selectedBoardId, boards]
  );
  const tasks = board?.tasks || [];

  // Board CRUD operations
  const createBoard = (board: Board) => {
    setBoards((prev) => [...prev, board]);
  };

  const updateBoard = (id: string, updated: Partial<Board>) => {
    setBoards((prev) =>
      prev.map((b) => (b.id === id ? { ...b, ...updated } : b))
    );
  };

  const deleteBoard = (id: string) => {
    setBoards((prev) => prev.filter((b) => b.id !== id));
    if (selectedBoardId === id) setSelectedBoardId(null);
  };

  // Task CRUD operations
  const createTask = (task: Task) => {
    if (!selectedBoardId) return;
    setBoards((prev) =>
      prev.map((b) =>
        b.id === selectedBoardId 
          ? { 
              ...b, 
              tasks: [
                ...b.tasks, 
                {
                  ...task,
                  createdAt: new Date().toISOString(),
                  updatedAt: new Date().toISOString()
                }
              ] 
            } 
          : b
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
                t.id === taskId 
                  ? { 
                      ...t, 
                      ...updated, 
                      updatedAt: new Date().toISOString() 
                    } 
                  : t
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
        boards,
        setBoards,
        createBoard,
        updateBoard,
        deleteBoard,
        getBoard,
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
