import React, { createContext, useContext } from "react";
import useLocalBoards from "../../hooks/useLocalBoard";
import type { Board } from ".././../types";

interface BoardsContextProps {
  boards: Board[];
  createBoard: (board: Board) => void;
  updateBoard: (id: string, updated: Partial<Board>) => void;
  deleteBoard: (id: string) => void;
  getBoard: (id: string) => Board | undefined;
}

const BoardsContext = createContext<BoardsContextProps | undefined>(undefined);

export const BoardsProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const boardsApi = useLocalBoards();
  return (
    <BoardsContext.Provider value={boardsApi}>
      {children}
    </BoardsContext.Provider>
  );
};

export const useBoards = () => {
  const ctx = useContext(BoardsContext);
  if (!ctx) throw new Error("useBoards must be used within a BoardsProvider");
  return ctx;
};
