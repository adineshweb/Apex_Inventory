import React from "react";

function Navbar({ totalItems, inStockCount, outOfStockCount }) {
  return (
    <nav className="navbar" id="app-navbar">
      <div className="navbar-brand">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          strokeWidth="2.5"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z"
          />
        </svg>
        <span>Apex Inventory</span>
      </div>

      <div className="navbar-metrics">
        <div className="metric-pill" id="metric-total">
          <span>Items:</span>
          <strong>{totalItems}</strong>
        </div>
        <div className="metric-pill" id="metric-instock" style={{ borderColor: "rgba(16, 185, 129, 0.2)" }}>
          <span style={{ color: "#34d399" }}>In Stock:</span>
          <strong style={{ color: "#10b981" }}>{inStockCount}</strong>
        </div>
        <div className="metric-pill" id="metric-outstock" style={{ borderColor: "rgba(239, 68, 68, 0.2)" }}>
          <span style={{ color: "#f87171" }}>Out:</span>
          <strong style={{ color: "#ef4444" }}>{outOfStockCount}</strong>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
