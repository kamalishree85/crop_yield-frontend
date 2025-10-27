import React, { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const [crops, setCrops] = useState([]);

  useEffect(() => {
    axios.get("https://crop-yield-backend-nznt.onrender.com/crops").then((res) => setCrops(res.data));
  }, []);

  return (
    <div className="card">
      <h2>🌿 Crop Dashboard</h2>
      {crops.length > 0 ? (
        <div className="grid">
          {crops.map((c) => (
            <div key={c.id} className="crop-card">
              <h3>{c.name}</h3>
              <p>ID: {c.id}</p>
              <p>Yield: {c.yield} kg/acre</p>
            </div>
          ))}
        </div>
      ) : (
        <p>No crops available.</p>
      )}
    </div>
  );
}

export default Home;
