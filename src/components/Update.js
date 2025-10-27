import React, { useState } from "react";
import axios from "axios";

function Update() {
  const [crop, setCrop] = useState({ id: "", name: "", yield: "" });
  const [msg, setMsg] = useState("");

  const handleUpdate = async () => {
    try {
      const res = await axios.put(`https://crop-yield-backend-nznt.onrender.com/crops/${crop.id}`, crop);
      setMsg(res.data.msg);
    } catch (err) {
      setMsg(err.response?.data?.msg || "Error updating crop");
    }
  };

  return (
    <div className="card">
      <h2>✏️ Update Crop</h2>
      <input
        type="number"
        placeholder="Crop ID"
        value={crop.id}
        onChange={(e) => setCrop({ ...crop, id: e.target.value })}
      />
      <input
        type="text"
        placeholder="New Crop Name"
        value={crop.name}
        onChange={(e) => setCrop({ ...crop, name: e.target.value })}
      />
      <input
        type="number"
        placeholder="New Yield (kg/acre)"
        value={crop.yield}
        onChange={(e) => setCrop({ ...crop, yield: e.target.value })}
      />
      <button onClick={handleUpdate}>🔄 Update</button>
      {msg && <p className="msg">{msg}</p>}
    </div>
  );
}

export default Update;
