import React, { useState, useEffect } from "react";
import { X, Calendar, User, Flag, FileText } from "lucide-react";
import type { Task } from "../../types";
import { useTaskContext } from "../context/TaskContext";

interface TaskFormProps {
  columnId: string;
  task?: Task | null;
  onClose: () => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ columnId, task, onClose }) => {
  const { tasks = [], createTask, updateTask } = useTaskContext();
  const [formData, setFormData] = useState<{
    title: string;
    description: string;
    creatorName: string;
    priority: "HIGH" | "MEDIUM" | "LOW";
    dueDate: string;
  }>({
    title: "",
    description: "",
    creatorName: "",
    priority: "MEDIUM",
    dueDate: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description || '',
        creatorName: task.createdBy,
        priority: task.priority,
        dueDate: task.dueDate || new Date().toISOString().split('T')[0],
      });
    }
  }, [task]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.creatorName.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    const taskData = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      createdBy: formData.creatorName.trim(),
      priority: formData.priority,
      dueDate: formData.dueDate || undefined,
    };

    if (task) {
      updateTask(task.id, taskData);
    } else {
      // Get all tasks for the current column to calculate the next order
      const columnTasks = tasks.filter((t: Task) => t.status === columnId);
      const maxOrder = columnTasks.length > 0
        ? Math.max(...columnTasks.map(t => t.order || 0))
        : 0;

      createTask({
        ...taskData,
        id: `task-${Date.now()}`,
        status: columnId as Task['status'],
        order: maxOrder + 1,
      });
    }

    onClose();
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <h2 className="text-xl font-semibold text-slate-800">
            {task ? "Edit Task" : "Create New Task"}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {/* Title */}
          <div className="mb-4">
            <label
              htmlFor="title"
              className="flex items-center text-sm font-medium text-slate-700 mb-2"
            >
              <FileText className="w-4 h-4 mr-2" />
              Task Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter task title"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              required
            />
          </div>

          {/* Description */}
          <div className="mb-4">
            <label
              htmlFor="description"
              className="block text-sm font-medium text-slate-700 mb-2"
            >
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter task description (optional)"
              rows={3}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            />
          </div>

          {/* Creator Name */}
          <div className="mb-4">
            <label
              htmlFor="creatorName"
              className="flex items-center text-sm font-medium text-slate-700 mb-2"
            >
              <User className="w-4 h-4 mr-2" />
              Creator Name
            </label>
            <input
              type="text"
              id="creatorName"
              name="creatorName"
              value={formData.creatorName}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {/* Priority */}
            <div>
              <label
                htmlFor="priority"
                className="flex items-center text-sm font-medium text-slate-700 mb-2"
              >
                <Flag className="w-4 h-4 mr-2" />
                Priority
              </label>
              <select
                id="priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            {/* Due Date */}
            <div>
              <label
                htmlFor="dueDate"
                className="flex items-center text-sm font-medium text-slate-700 mb-2"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Due Date
              </label>
              <input
                type="date"
                id="dueDate"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                required
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-slate-600 hover:text-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {task ? "Update Task" : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;
