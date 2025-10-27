// ======= App.js =======
import React from "react";
import {  Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import Add from "./components/Add";
import Update from "./components/Update";
import Delete from "./components/Delete";
import "./App.css";

function App() {
  return (
      <div className="app-container">
        <header>
          <h1>🌾 Crop Yield Management</h1>
          <nav>
            <Link to="/">Dashboard</Link>
            <Link to="/add">Add Crop</Link>
            <Link to="/update">Update Crop</Link>
            <Link to="/delete">Delete Crop</Link>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add" element={<Add />} />
            <Route path="/update" element={<Update />} />
            <Route path="/delete" element={<Delete />} />
          </Routes>
        </main>

        <footer>
          <p>© 2025 Crop Yield Manager | Built with React + Express</p>
        </footer>
      </div>
  );
}

export default App;
