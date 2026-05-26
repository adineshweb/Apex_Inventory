import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import ItemForm from "../components/ItemForm";
import ItemTable from "../components/ItemTable";
import { getItems, getItemTypes } from "../api/itemApi";

function Home() {
  const [items, setItems] = useState([]);
  const [itemTypes, setItemTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Statistics
  const totalItems = items.length;
  const inStockCount = items.filter((item) => item.stock_available).length;
  const outOfStockCount = totalItems - inStockCount;

  // Load all initial data
  const loadData = async () => {
    try {
      setLoading(true);
      const [itemsResponse, typesResponse] = await Promise.all([
        getItems(),
        getItemTypes(),
      ]);

      if (itemsResponse.success) {
        setItems(itemsResponse.data);
      }
      if (typesResponse.success) {
        setItemTypes(typesResponse.data);
      }
      setError("");
    } catch (err) {
      console.error("Dashboard Loading Error:", err);
      setError("Failed to load inventory data. Please check if the server and database are running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="app-container" id="home-page-container">
      {/* Navbar with live metrics */}
      <Navbar
        totalItems={totalItems}
        inStockCount={inStockCount}
        outOfStockCount={outOfStockCount}
      />

      <main className="main-content">
        {error && (
          <div className="alert alert-danger" id="global-dashboard-error">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>
              <strong>Error: </strong> {error}
              <button
                className="btn btn-secondary"
                style={{ marginLeft: "1rem", padding: "0.25rem 0.75rem", fontSize: "0.8rem" }}
                onClick={loadData}
              >
                Retry Connection
              </button>
            </div>
          </div>
        )}

        {loading && items.length === 0 ? (
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "300px" }}>
            <div className="loading-spinner" style={{ fontSize: "1.2rem", color: "var(--primary)", fontWeight: "600" }}>
              Loading Apex System Dashboards...
            </div>
          </div>
        ) : (
          <div className="dashboard-grid">
            {/* Purchase Logging Panel */}
            <ItemForm
              itemTypes={itemTypes}
              onPurchaseSuccess={loadData}
            />

            {/* Inventory Listing Panel */}
            <ItemTable
              items={items}
              itemTypes={itemTypes}
              onActionSuccess={loadData}
            />
          </div>
        )}
      </main>

      <footer>
        <p>© 2026 Apex Inventory Management System. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;
