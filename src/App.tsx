import "./App.css";
import { Routes, Route } from "react-router";
import Home from "./components/home";
import TableView from "./components/board/view/BoardView";
import Index from "./components/board/detail/Index";
import { TaskProvider } from "./components/context/TaskContext";
import { BoardsProvider } from "./components/context/BoardContext";

function App() {
  return (
    <>
      <BoardsProvider>
        <TaskProvider>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/table" element={<TableView />} />
            <Route path="/table/:boardId" element={<Index />} />
          </Routes>
        </TaskProvider>
      </BoardsProvider>
    </>
  );
}

export default App;
