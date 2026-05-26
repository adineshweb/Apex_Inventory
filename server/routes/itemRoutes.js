const express = require("express");
const router = express.Router();

const itemController = require("../controllers/itemController");
const { createItemsValidation, updateItemValidation } = require("../validations/itemValidation");
const { validationMiddleware } = require("../middleware/validationMiddleware");

// @route   POST /api/items
// @desc    Create purchase with multiple items
router.post(
  "/items",
  createItemsValidation,
  validationMiddleware,
  itemController.createItems
);

// @route   GET /api/items
// @desc    Get all items with JOIN (itemType & purchase)
router.get("/items", itemController.getItems);

// @route   GET /api/item-types
// @desc    Get all available item types (for UI dropdown)
router.get("/item-types", itemController.getItemTypes);

// @route   PUT /api/items/:id
// @desc    Update item details and associated purchase date
router.put(
  "/items/:id",
  updateItemValidation,
  validationMiddleware,
  itemController.updateItem
);

// @route   DELETE /api/items/:id
// @desc    Delete item and auto-cleanup purchase if empty
router.delete("/items/:id", itemController.deleteItem);

module.exports = router;
