import React, { useState } from "react";
import { createPurchase } from "../api/itemApi";

function ItemForm({ itemTypes, onPurchaseSuccess }) {
  const getTodayDate = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  };

  const [purchaseDate, setPurchaseDate] = useState(getTodayDate());
  const [items, setItems] = useState([
    { name: "", item_type_id: "", stock_available: false },
  ]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleItemChange = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setItems(newItems);
  };

  const handleAddMore = () => {
    setItems([
      ...items,
      { name: "", item_type_id: "", stock_available: false },
    ]);
  };

  const handleRemoveRow = (index) => {
    if (items.length > 1) {
      setItems(items.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    // Form client-side validation
    if (!purchaseDate) {
      setErrorMsg("Purchase date is required");
      return;
    }

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (!item.name.trim()) {
        setErrorMsg(`Item #${i + 1}: Name is required`);
        return;
      }
      if (!item.item_type_id) {
        setErrorMsg(`Item #${i + 1}: Category is required`);
        return;
      }
    }

    setLoading(true);
    try {
      const payload = {
        purchase_date: purchaseDate,
        items: items.map((it) => ({
          name: it.name.trim(),
          item_type_id: parseInt(it.item_type_id, 10),
          stock_available: it.stock_available,
        })),
      };

      const result = await createPurchase(payload);
      if (result.success) {
        setSuccessMsg("Purchase and items added successfully!");
        setItems([{ name: "", item_type_id: "", stock_available: false }]);
        setPurchaseDate(getTodayDate());
        if (onPurchaseSuccess) {
          onPurchaseSuccess();
        }
      } else {
        setErrorMsg(result.message || "Failed to register purchase");
      }
    } catch (err) {
      const errors = err.response?.data?.errors;
      if (errors && Array.isArray(errors)) {
        setErrorMsg(`Validation error: ${errors[0].message} (Field: ${errors[0].field})`);
      } else {
        setErrorMsg(err.response?.data?.message || err.message || "Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card" id="purchase-form-card">
      <div className="card-title">
        <span>Log Purchase</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>

      {errorMsg && (
        <div className="alert alert-danger" id="form-error">
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <div>{errorMsg}</div>
        </div>
      )}

      {successMsg && (
        <div className="alert alert-success" id="form-success">
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>{successMsg}</div>
        </div>
      )}

      <form onSubmit={handleSubmit} id="purchase-form">
        <div className="form-group">
          <label className="form-label" htmlFor="purchase_date">Purchase Date</label>
          <input
            type="date"
            id="purchase_date"
            className="form-control"
            value={purchaseDate}
            onChange={(e) => setPurchaseDate(e.target.value)}
            required
          />
        </div>

        <div style={{ marginBottom: "1rem", fontWeight: "600", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
          Items in this purchase:
        </div>

        {items.map((item, index) => (
          <div key={index} className="dynamic-item-row" id={`item-row-${index}`}>
            <div className="row-header">
              <span className="row-number">Item #{index + 1}</span>
              {items.length > 1 && (
                <button
                  type="button"
                  className="remove-row-btn"
                  onClick={() => handleRemoveRow(index)}
                  title="Remove this item"
                >
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              )}
            </div>

            <div className="form-group">
              <input
                type="text"
                placeholder="Item Name"
                className="form-control"
                value={item.name}
                onChange={(e) => handleItemChange(index, "name", e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <select
                className="form-control"
                value={item.item_type_id}
                onChange={(e) => handleItemChange(index, "item_type_id", e.target.value)}
                required
              >
                <option value="">Select Category</option>
                {itemTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.type_name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="checkbox-container">
                <input
                  type="checkbox"
                  className="checkbox-hidden"
                  checked={item.stock_available}
                  onChange={(e) => handleItemChange(index, "stock_available", e.target.checked)}
                />
                <div className="checkbox-custom"></div>
                <div className="checkbox-label">In Stock / Available</div>
              </label>
            </div>
          </div>
        ))}

        <button
          type="button"
          className="btn btn-secondary btn-add-item"
          onClick={handleAddMore}
          id="btn-add-item-row"
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Add Another Item
        </button>

        <button
          type="submit"
          className="btn btn-primary"
          style={{ width: "100%" }}
          disabled={loading}
          id="btn-submit-purchase"
        >
          {loading ? "Registering..." : "Submit Purchase"}
        </button>
      </form>
    </div>
  );
}

export default ItemForm;
