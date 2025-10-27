import React, { useState } from "react";
import axios from "axios";

function Delete() {
  const [id, setId] = useState("");
  const [msg, setMsg] = useState("");

  const handleDelete = async () => {
    try {
      const res = await axios.delete(`https://crop-yield-backend-nznt.onrender.com/crops/${id}`);
      setMsg(res.data.msg);
    } catch (err) {
      setMsg(err.response?.data?.msg || "Error deleting crop");
    }
  };

  return (
    <div className="card">
      <h2>🗑️ Delete Crop</h2>
      <input
        type="number"
        placeholder="Crop ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />
      <button className="delete-btn" onClick={handleDelete}>
        Delete
      </button>
      {msg && <p className="msg">{msg}</p>}
    </div>
  );
}

export default Delete;
