import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Home from "./pages/home";
import AddTask from "./pages/add";
import EditTask from "./pages/edit";
import Completed from "./pages/complete";

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Buy Milk", detail: "2 packets", completed: false },
    { id: 2, title: "Study React", detail: "Router + Tailwind", completed: false },
  ]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home tasks={tasks} setTasks={setTasks} />} />
        <Route path="/add" element={<AddTask tasks={tasks} setTasks={setTasks} />} />
        <Route path="/edit/:id" element={<EditTask tasks={tasks} setTasks={setTasks} />} />
        <Route path="/completed" element={<Completed tasks={tasks} />} />
      </Routes>
    </BrowserRouter>
  );
}
