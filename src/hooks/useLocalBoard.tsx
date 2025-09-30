import { useState, useEffect, useCallback } from "react";
import type { Board, Task } from "../types";
import { INITIAL_TASKS } from "./useLocalStorage";

const STORAGE_KEY = "boards";

// Example initial board with tasks
const INITIAL_BOARDS: Board[] = [
  {
    id: "board-1",
    name: "Main Board",
    description: "This is the main board for managing tasks.",
    createdAt: new Date().toISOString(),
    status: "ACTIVE",
    tags: ["project", "priority"],
    tasks: INITIAL_TASKS,
  },
  {
    id: "board-2",
    name: "Second Board",
    description: "This is the second board for managing tasks.",
    createdAt: new Date().toISOString(),
    status: "ACTIVE",
    tags: ["project", "priority"],
    tasks: [],
  },
];

function useLocalBoards() {
  const [boards, setBoards] = useState<Board[]>(INITIAL_BOARDS);

  // Load boards from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setBoards(JSON.parse(stored));
      } catch {
        setBoards(INITIAL_BOARDS); // fallback to initial boards
      }
    } else {
      setBoards(INITIAL_BOARDS); // if nothing in storage
    }
  }, []);

  // Persist on change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(boards));
  }, [boards]);

  // CRUD for boards
  const createBoard = useCallback((board: Board) => {
    setBoards((prev) => [...prev, board]);
  }, []);

  const updateBoard = useCallback((id: string, updated: Partial<Board>) => {
    setBoards((prev) =>
      prev.map((b) => (b.id === id ? { ...b, ...updated } : b))
    );
  }, []);

  const deleteBoard = useCallback((id: string) => {
    setBoards((prev) => prev.filter((b) => b.id !== id));
  }, []);

  const getBoard = useCallback(
    (id: string) => boards.find((b) => b.id === id),
    [boards]
  );

  // CRUD for tasks inside a board
  const createTask = useCallback((boardId: string, task: Task) => {
    setBoards((prev) =>
      prev.map((b) =>
        b.id === boardId ? { ...b, tasks: [...b.tasks, task] } : b
      )
    );
  }, []);

  const updateTask = useCallback(
    (boardId: string, taskId: string, updated: Partial<Task>) => {
      setBoards((prev) =>
        prev.map((b) =>
          b.id === boardId
            ? {
                ...b,
                tasks: b.tasks.map((t) =>
                  t.id === taskId ? { ...t, ...updated } : t
                ),
              }
            : b
        )
      );
    },
    []
  );

  const deleteTask = useCallback((boardId: string, taskId: string) => {
    setBoards((prev) =>
      prev.map((b) =>
        b.id === boardId
          ? { ...b, tasks: b.tasks.filter((t) => t.id !== taskId) }
          : b
      )
    );
  }, []);

  const getTask = useCallback(
    (boardId: string, taskId: string) =>
      boards.find((b) => b.id === boardId)?.tasks.find((t) => t.id === taskId),
    [boards]
  );

  return {
    boards,
    createBoard,
    updateBoard,
    deleteBoard,
    getBoard,
    createTask,
    updateTask,
    deleteTask,
    getTask,
  };
}

export default useLocalBoards;
