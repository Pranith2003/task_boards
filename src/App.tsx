import "./App.css";
import { Routes, Route } from "react-router";
import Home from "./components/home";
import TableView from "./components/board/view/table";
import Index from "./components/board/detail/Index";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/table" element={<TableView />} />
        <Route path="/table/index" element={<Index />} />
      </Routes>
    </>
  );
}

export default App;
