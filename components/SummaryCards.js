import React from "react";

function SummaryCards() {

  const cardStyle = {
    background: "white",
    padding: "20px",
    margin: "10px",
    borderRadius: "10px",
    boxShadow: "0 2px 5px gray",
    flex: 1
  };

  return (
    <div style={{display: "flex"}}>

      <div style={cardStyle}>
        <h3>Total Commodities</h3>
        <h2>25</h2>
      </div>

      <div style={cardStyle}>
        <h3>Total Markets</h3>
        <h2>120</h2>
      </div>

      <div style={cardStyle}>
        <h3>Opportunities Found</h3>
        <h2>8</h2>
      </div>

    </div>
  );
}

export default SummaryCards;
