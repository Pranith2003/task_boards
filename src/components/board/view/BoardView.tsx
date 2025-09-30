import React, { useState } from "react";
import {
  Plus,
  Calendar,
  User,
  CreditCard as Edit,
  Trash2,
  Search,
} from "lucide-react";
import type { Board } from "../../../types";
import BoardForm from "../../forms/boardForm";
import useLocalBoards from "../../../hooks/useLocalBoard";
import { useNavigate } from "react-router";
import { useTaskContext } from "../../context/TaskContext";

const BoardView = () => {
  const { boards, deleteBoard } = useLocalBoards();
  const { setSelectedBoardId } = useTaskContext();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingBoard, setEditingBoard] = useState<Board | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const filteredBoards = boards.filter(
    (board) =>
      board.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      board.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const handleDelete = (boardId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (
      window.confirm(
        "Are you sure you want to delete this board? This will also delete all columns and tasks."
      )
    ) {
      deleteBoard(boardId);
    }
  };

  const handleEdit = (board: Board, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingBoard(board);
    setShowCreateForm(true);
  };

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">
            Task Boards
          </h1>
          <p className="text-slate-600">
            Organize and manage your projects efficiently
          </p>
        </div>

        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search boards..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            />
          </div>
          <button
            onClick={() => {
              setEditingBoard(null);
              setShowCreateForm(true);
            }}
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
          >
            <Plus className="w-5 h-5 mr-2" />
            Create Board
          </button>
        </div>

        {/* Boards Grid */}
        {filteredBoards.length === 0 ? (
          <div className="text-center py-16">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 max-w-md mx-auto">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plus className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">
                {searchTerm ? "No boards found" : "No boards yet"}
              </h3>
              <p className="text-slate-600 mb-6">
                {searchTerm
                  ? "Try adjusting your search terms"
                  : "Get started by creating your first board"}
              </p>
              {!searchTerm && (
                <button
                  onClick={() => {
                    setEditingBoard(null);
                    setShowCreateForm(true);
                  }}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your First Board
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBoards.map((board) => (
              <div
                key={board.id}
                onClick={() => {
                  setSelectedBoardId(board.id);
                  navigate(`/table/${board.id}`);
                }}
                className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-all duration-200 cursor-pointer group"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                    {board.name}
                  </h3>
                  <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => handleEdit(board, e)}
                      className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => handleDelete(board.id, e)}
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <p className="text-slate-600 mb-6 line-clamp-2">
                  {board.description}
                </p>

                <div className="flex items-center justify-between text-sm text-slate-500">
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-1" />
                    {/* <span>{getTaskCount(board.id)} tasks</span> */}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>{formatDate(board.createdAt)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Board Form Modal */}
        {showCreateForm && (
          <BoardForm
            board={editingBoard}
            onClose={() => {
              setShowCreateForm(false);
              setEditingBoard(null);
            }}
          />
        )}
      </div>
    </div>
  );
};

export default BoardView;
