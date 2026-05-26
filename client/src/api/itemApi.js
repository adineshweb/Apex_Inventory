import axios from "axios";

// Base API configuration
const API_BASE_URL = "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Fetch all inventory items (joins item types and purchase details)
 */
export const getItems = async () => {
  const response = await api.get("/items");
  return response.data;
};

/**
 * Fetch all available item types (for category selection)
 */
export const getItemTypes = async () => {
  const response = await api.get("/item-types");
  return response.data;
};

/**
 * Create a new purchase with multiple items
 * @param {Object} purchaseData - { purchase_date, items: [{ name, item_type_id, stock_available }] }
 */
export const createPurchase = async (purchaseData) => {
  const response = await api.post("/items", purchaseData);
  return response.data;
};

/**
 * Update an existing item's name, category, stock, or purchase date
 * @param {number} id - Item ID
 * @param {Object} updateData - { name, item_type_id, stock_available, purchase_date }
 */
export const updateItem = async (id, updateData) => {
  const response = await api.put(`/items/${id}`, updateData);
  return response.data;
};

/**
 * Delete an item (and clean up purchase if no items left)
 * @param {number} id - Item ID
 */
export const deleteItem = async (id) => {
  const response = await api.delete(`/items/${id}`);
  return response.data;
};

export default {
  getItems,
  getItemTypes,
  createPurchase,
  updateItem,
  deleteItem,
};
