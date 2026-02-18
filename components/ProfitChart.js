import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

function ProfitChart() {

  const data = [
    { name: "Tomato", profit: 200 },
    { name: "Onion", profit: 250 },
    { name: "Potato", profit: 150 }
  ];

  return (
    <div>

      <h3>Profit Chart</h3>

      <BarChart width={500} height={300} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="profit" fill="#2e7d32" />
      </BarChart>

    </div>
  );
}

export default ProfitChart;
