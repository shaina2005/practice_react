import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import React, { useState } from "react";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import Tasks from "./Pages/Tasks";
import DisplayAll from "./Pages/DisplayAll";
import AddNew from "./Pages/AddNew";
import DatabaseAll from "./Pages/DatabaseAll";
import DatabaseAdd from "./Pages/DatabaseAdd";
import C1 from "./Components/C1";
function App() {
  const [data, setData] = useState(10);

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/alltasks" element={<DisplayAll />} />
          <Route path="/postTask" element={<AddNew />} />
          <Route path="/dball" element={<DatabaseAll />} />
          <Route path="/dbadd" element={<DatabaseAdd />} />
          <Route path="/proping" element={<C1 data={data} />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
