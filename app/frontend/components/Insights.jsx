import React, { useState } from "react";
import axios from "axios";

export default function Insights() {
  const [country, setCountry] = useState("");
  const [stats, setStats] = useState(null);

  const fetchStats = async () => {
    const response = await axios.get(
      `/api/v1/insights/country?country=${country}`
    );

    setStats(response.data);
  };

  return (
    <div>
      <h2>Salary Insights</h2>

      <input
        placeholder="Country"
        onChange={(e) => setCountry(e.target.value)}
      />

      <button onClick={fetchStats}>
        Get Insights
      </button>

      {stats && (
        <div>
          <p>Min Salary: {stats.min_salary}</p>
          <p>Max Salary: {stats.max_salary}</p>
          <p>Average Salary: {stats.avg_salary}</p>
        </div>
      )}
    </div>
  );
}
