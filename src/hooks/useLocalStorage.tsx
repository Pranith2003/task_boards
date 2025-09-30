import { useState, useEffect, useCallback } from "react";
import type { Task } from "../types";

const STORAGE_KEY = "tasks";
export const INITIAL_TASKS: Task[] = [
  {
    id: "1",
    title: "Research Project",
    description: "Gather requirements and create initial documentation",
    status: "TODO",
    createdBy: "Alice",
    dueDate: "2025-10-05",
    priority: "HIGH",
  },
  {
    id: "2",
    title: "Design System",
    description: "Create component library and design tokens",
    status: "TODO",
    createdBy: "Bob",
    dueDate: "2025-10-10",
    priority: "MEDIUM",
  },
  {
    id: "3",
    title: "API Integration",
    description: "Implement REST API endpoints",
    status: "IN_PROGRESS",
    createdBy: "Charlie",
    dueDate: "2025-10-15",
    priority: "HIGH",
  },
  {
    id: "4",
    title: "Testing",
    description: "Write unit tests for core functionality",
    status: "DONE",
    createdBy: "Diana",
    dueDate: "2025-09-28",
    priority: "LOW",
  },
  {
    id: "5",
    title: "Deployment Setup",
    description: "Configure CI/CD pipeline for staging environment",
    status: "TODO",
    createdBy: "Eve",
    priority: "HIGH",
  },
  {
    id: "6",
    title: "Code Review",
    description: "Review pull requests for feature branch",
    status: "IN_PROGRESS",
    createdBy: "Frank",
    priority: "MEDIUM",
  },
  {
    id: "7",
    title: "User Authentication",
    description: "Implement JWT-based login and signup flow",
    status: "TODO",
    createdBy: "Grace",
    priority: "HIGH",
  },
  {
    id: "8",
    title: "UI Polish",
    description: "Refine layout and typography for dashboard",
    status: "IN_PROGRESS",
    createdBy: "Hank",
    dueDate: "2025-10-12",
    priority: "LOW",
  },
  {
    id: "9",
    title: "Analytics Setup",
    description: "Integrate Google Analytics and event tracking",
    status: "TODO",
    createdBy: "Ivy",
    dueDate: "2025-11-01",
    priority: "MEDIUM",
  },
  {
    id: "10",
    title: "Documentation",
    description: "Update README and developer onboarding guide",
    status: "DONE",
    createdBy: "Jack",
    dueDate: "2025-09-20",
    priority: "LOW",
  },
];

function useLocalStorage() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);

  // load for the browser storage
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setTasks(JSON.parse(stored));
      } catch {
        setTasks([]);
      }
    }
  }, []);

  // Persist tasks on change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const createTask = useCallback((task: Task) => {
    setTasks((prev) => [...prev, task]);
  }, []);

  const updateTask = useCallback((id: string, updated: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updated } : task))
    );
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  const getTask = useCallback(
    (id: string) => tasks.find((task) => task.id === id),
    [tasks]
  );

  return { tasks, createTask, updateTask, deleteTask, getTask };
}

export default useLocalStorage;
