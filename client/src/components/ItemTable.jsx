import React, { useState } from "react";
import { updateItem, deleteItem } from "../api/itemApi";

function ItemTable({ items, itemTypes, onActionSuccess }) {
  // State for search and filter
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortField, setSortField] = useState("createdAt");
  const [sortDirection, setSortDirection] = useState("desc");

  // State for Edit Modal
  const [editingItem, setEditingItem] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    item_type_id: "",
    stock_available: false,
    purchase_date: "",
  });
  const [editError, setEditError] = useState("");
  const [editLoading, setEditLoading] = useState(false);

  // Handle Sort
  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  // Open Edit Modal
  const handleOpenEdit = (item) => {
    setEditError("");
    setEditingItem(item);
    setEditForm({
      name: item.name,
      item_type_id: item.item_type_id,
      stock_available: item.stock_available,
      purchase_date: item.purchase?.purchase_date || "",
    });
  };

  // Close Edit Modal
  const handleCloseEdit = () => {
    setEditingItem(null);
  };

  // Submit Edit Form
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setEditError("");

    if (!editForm.name.trim()) {
      setEditError("Name is required");
      return;
    }
    if (!editForm.item_type_id) {
      setEditError("Category is required");
      return;
    }
    if (!editForm.purchase_date) {
      setEditError("Purchase date is required");
      return;
    }

    setEditLoading(true);
    try {
      const result = await updateItem(editingItem.id, {
        name: editForm.name.trim(),
        item_type_id: parseInt(editForm.item_type_id, 10),
        stock_available: editForm.stock_available,
        purchase_date: editForm.purchase_date,
      });

      if (result.success) {
        setEditingItem(null);
        if (onActionSuccess) {
          onActionSuccess();
        }
      } else {
        setEditError(result.message || "Failed to update item");
      }
    } catch (err) {
      setEditError(err.response?.data?.message || err.message || "Something went wrong");
    } finally {
      setEditLoading(false);
    }
  };

  // Handle Delete
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      try {
        const result = await deleteItem(id);
        if (result.success) {
          if (onActionSuccess) {
            onActionSuccess();
          }
        } else {
          alert(result.message || "Failed to delete item");
        }
      } catch (err) {
        alert(err.response?.data?.message || err.message || "Failed to delete item");
      }
    }
  };

  // Filtering Logic
  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.itemType?.type_name.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      String(item.item_type_id) === String(selectedCategory);

    return matchesSearch && matchesCategory;
  });

  // Sorting Logic
  const sortedItems = [...filteredItems].sort((a, b) => {
    let aVal = "";
    let bVal = "";

    if (sortField === "name") {
      aVal = a.name.toLowerCase();
      bVal = b.name.toLowerCase();
    } else if (sortField === "type") {
      aVal = a.itemType?.type_name?.toLowerCase() || "";
      bVal = b.itemType?.type_name?.toLowerCase() || "";
    } else if (sortField === "date") {
      aVal = a.purchase?.purchase_date || "";
      bVal = b.purchase?.purchase_date || "";
    } else if (sortField === "stock") {
      aVal = a.stock_available ? 1 : 0;
      bVal = b.stock_available ? 1 : 0;
    } else {
      // Default: createdAt
      aVal = a.createdAt || "";
      bVal = b.createdAt || "";
    }

    if (aVal < bVal) return sortDirection === "asc" ? -1 : 1;
    if (aVal > bVal) return sortDirection === "asc" ? 1 : -1;
    return 0;
  });

  return (
    <div className="card" id="inventory-table-card">
      <div className="card-title">
        <span>Inventory Items</span>
        <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
          Showing {sortedItems.length} of {items.length}
        </span>
      </div>

      {/* Controls: Search and Filter */}
      <div className="table-controls">
        <div className="search-wrapper">
          <svg
            className="search-icon"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            className="form-control"
            placeholder="Search items by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            id="search-input"
          />
        </div>

        <div className="filter-wrapper">
          <select
            className="form-control"
            style={{ width: "160px" }}
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            id="filter-category"
          >
            <option value="All">All Categories</option>
            {itemTypes.map((type) => (
              <option key={type.id} value={type.id}>
                {type.type_name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table Section */}
      {sortedItems.length === 0 ? (
        <div className="empty-state" id="table-empty-state">
          <svg
            width="48"
            height="48"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0l-3-3m3 3l3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z"
            />
          </svg>
          <h3>No items found</h3>
          <p>Try refining your search/filter or add new items via the purchase form.</p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="inventory-table" id="items-table">
            <thead>
              <tr>
                <th onClick={() => handleSort("name")} id="th-name">
                  <div className="th-content">
                    Item Name
                    {sortField === "name" && (sortDirection === "asc" ? " ▲" : " ▼")}
                  </div>
                </th>
                <th onClick={() => handleSort("type")} id="th-category">
                  <div className="th-content">
                    Category
                    {sortField === "type" && (sortDirection === "asc" ? " ▲" : " ▼")}
                  </div>
                </th>
                <th onClick={() => handleSort("stock")} id="th-stock">
                  <div className="th-content">
                    Stock Availability
                    {sortField === "stock" && (sortDirection === "asc" ? " ▲" : " ▼")}
                  </div>
                </th>
                <th onClick={() => handleSort("date")} id="th-date">
                  <div className="th-content">
                    Purchase Date
                    {sortField === "date" && (sortDirection === "asc" ? " ▲" : " ▼")}
                  </div>
                </th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sortedItems.map((item) => (
                <tr key={item.id} id={`row-item-${item.id}`}>
                  <td style={{ fontWeight: "500" }}>{item.name}</td>
                  <td>
                    <span className="badge badge-category">
                      {item.itemType?.type_name || "N/A"}
                    </span>
                  </td>
                  <td>
                    {item.stock_available ? (
                      <span className="badge badge-stock-in">In Stock</span>
                    ) : (
                      <span className="badge badge-stock-out">Out of Stock</span>
                    )}
                  </td>
                  <td style={{ color: "var(--text-secondary)" }}>
                    {item.purchase?.purchase_date || "N/A"}
                  </td>
                  <td className="actions-cell">
                    <button
                      className="btn btn-secondary btn-icon-only btn-edit"
                      onClick={() => handleOpenEdit(item)}
                      title="Edit Item"
                      id={`btn-edit-item-${item.id}`}
                    >
                      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                    </button>
                    <button
                      className="btn btn-danger btn-icon-only btn-delete"
                      onClick={() => handleDelete(item.id)}
                      title="Delete Item"
                      id={`btn-delete-item-${item.id}`}
                    >
                      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Edit Modal Popup */}
      {editingItem && (
        <div className="modal-overlay" id="edit-modal-overlay">
          <div className="modal-content" id="edit-modal-content">
            <div className="modal-header">
              <h3>Edit Item details</h3>
              <button className="modal-close-btn" onClick={handleCloseEdit} id="edit-modal-close">
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleEditSubmit}>
              <div className="modal-body">
                {editError && (
                  <div className="alert alert-danger" id="edit-modal-error">
                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <div>{editError}</div>
                  </div>
                )}

                <div className="form-group">
                  <label className="form-label" htmlFor="edit-name">Item Name</label>
                  <input
                    type="text"
                    id="edit-name"
                    className="form-control"
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="edit-category">Category</label>
                  <select
                    id="edit-category"
                    className="form-control"
                    value={editForm.item_type_id}
                    onChange={(e) => setEditForm({ ...editForm, item_type_id: e.target.value })}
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
                  <label className="form-label" htmlFor="edit-date">Purchase Date</label>
                  <input
                    type="date"
                    id="edit-date"
                    className="form-control"
                    value={editForm.purchase_date}
                    onChange={(e) => setEditForm({ ...editForm, purchase_date: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group" style={{ marginTop: "1.5rem" }}>
                  <label className="checkbox-container">
                    <input
                      type="checkbox"
                      className="checkbox-hidden"
                      checked={editForm.stock_available}
                      onChange={(e) => setEditForm({ ...editForm, stock_available: e.target.checked })}
                    />
                    <div className="checkbox-custom"></div>
                    <div className="checkbox-label">In Stock / Available</div>
                  </label>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleCloseEdit}
                  id="btn-edit-cancel"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={editLoading}
                  id="btn-edit-save"
                >
                  {editLoading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ItemTable;
