import React, { useState } from "react";
import axios from "axios";

function Add() {
  const [crop, setCrop] = useState({ id: "", name: "", yield: "" });
  const [msg, setMsg] = useState("");

  const handleAdd = async () => {
    try {
      const res = await axios.post("https://crop-yield-backend-nznt.onrender.com/crops", crop);
      setMsg(res.data.msg);
    } catch (err) {
      setMsg(err.response?.data?.msg || "Error adding crop");
    }
  };

  return (
    <div className="card">
      <h2>Add New Crop</h2>
      <input
        type="number"
        placeholder="Crop ID"
        value={crop.id}
        onChange={(e) => setCrop({ ...crop, id: e.target.value })}
      />
      <input
        type="text"
        placeholder="Crop Name"
        value={crop.name}
        onChange={(e) => setCrop({ ...crop, name: e.target.value })}
      />
      <input
        type="number"
        placeholder="Yield (kg/acre)"
        value={crop.yield}
        onChange={(e) => setCrop({ ...crop, yield: e.target.value })}
      />
      <button onClick={handleAdd}>➕ Add Crop</button>
      {msg && <p className="msg">{msg}</p>}
    </div>
  );
}

export default Add;
