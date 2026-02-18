import React, { useEffect, useState } from "react";
import axios from "axios";

function ArbitrageTable() {

  const [data, setData] = useState([]);

  useEffect(() => {

    // API connection
    axios.get("http://localhost:5000/arbitrage")
      .then(response => {
        setData(response.data);
      })
      .catch(() => {

        // Demo data if API not running
        setData([
          {
            commodity: "Tomato",
            buy: "Chennai",
            sell: "Bangalore",
            profit: 200
          },
          {
            commodity: "Onion",
            buy: "Madurai",
            sell: "Coimbatore",
            profit: 250
          }
        ]);

      });

  }, []);

  return (
    <div style={{marginTop: "20px"}}>

      <h3>Arbitrage Opportunities</h3>

      <table width="100%" border="1" cellPadding="10">

        <thead>
          <tr>
            <th>Commodity</th>
            <th>Buy Market</th>
            <th>Sell Market</th>
            <th>Profit</th>
          </tr>
        </thead>

        <tbody>

          {data.map((item, index) => (
            <tr key={index}>
              <td>{item.commodity}</td>
              <td>{item.buy}</td>
              <td>{item.sell}</td>
              <td style={{color: "green"}}>₹{item.profit}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default ArbitrageTable;
