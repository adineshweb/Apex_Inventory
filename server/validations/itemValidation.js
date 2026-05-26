const { body, param } = require("express-validator");

// Validation schema for creating a purchase with multiple items
exports.createItemsValidation = [
  body("purchase_date")
    .notEmpty()
    .withMessage("Purchase date is required")
    .isDate()
    .withMessage("Purchase date must be a valid date (YYYY-MM-DD)"),

  body("items")
    .isArray({ min: 1 })
    .withMessage("At least one item is required in the purchase"),

  body("items.*.name")
    .trim()
    .notEmpty()
    .withMessage("Item name is required")
    .isLength({ max: 255 })
    .withMessage("Item name cannot exceed 255 characters"),

  body("items.*.item_type_id")
    .notEmpty()
    .withMessage("Item type is required")
    .isInt()
    .withMessage("Item type ID must be an integer"),

  body("items.*.stock_available")
    .optional()
    .isBoolean()
    .withMessage("Stock availability must be a boolean value"),
];

// Validation schema for updating a single item
exports.updateItemValidation = [
  param("id")
    .isInt()
    .withMessage("Item ID must be an integer"),

  body("name")
    .trim()
    .notEmpty()
    .withMessage("Item name is required")
    .isLength({ max: 255 })
    .withMessage("Item name cannot exceed 255 characters"),

  body("item_type_id")
    .notEmpty()
    .withMessage("Item type is required")
    .isInt()
    .withMessage("Item type ID must be an integer"),

  body("stock_available")
    .isBoolean()
    .withMessage("Stock availability must be a boolean value"),

  body("purchase_date")
    .notEmpty()
    .withMessage("Purchase date is required")
    .isDate()
    .withMessage("Purchase date must be a valid date (YYYY-MM-DD)"),
];
