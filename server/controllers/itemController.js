const { Item, ItemType, Purchase, sequelize } = require("../models");

/**
 * Create Purchase with Multiple Items
 * POST /api/items
 */
exports.createItems = async (req, res) => {
  const transaction = await sequelize.transaction();
  try {
    const { purchase_date, items } = req.body;

    // 1. Create the purchase
    const purchase = await Purchase.create(
      { purchase_date },
      { transaction }
    );

    // 2. Map items with purchase_id
    const itemData = items.map((item) => ({
      name: item.name,
      stock_available: item.stock_available ?? false,
      item_type_id: parseInt(item.item_type_id, 10),
      purchase_id: purchase.id,
    }));

    // 3. Bulk create the items
    const createdItems = await Item.bulkCreate(itemData, { transaction });

    // Commit transaction
    await transaction.commit();

    res.status(201).json({
      success: true,
      message: "Purchase and items created successfully",
      data: {
        purchase,
        items: createdItems,
      },
    });
  } catch (error) {
    // Rollback transaction on failure
    await transaction.rollback();
    res.status(500).json({
      success: false,
      message: "Failed to create purchase and items",
      error: error.message,
    });
  }
};

/**
 * Get All Items with JOINs (ItemType and Purchase)
 * GET /api/items
 */
exports.getItems = async (req, res) => {
  try {
    const items = await Item.findAll({
      include: [
        {
          model: ItemType,
          as: "itemType",
          attributes: ["type_name"],
        },
        {
          model: Purchase,
          as: "purchase",
          attributes: ["purchase_date"],
        },
      ],
      order: [["createdAt", "DESC"]], // Show newest first
    });

    res.status(200).json({
      success: true,
      count: items.length,
      data: items,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch items",
      error: error.message,
    });
  }
};

/**
 * Update Item (and its associated purchase date)
 * PUT /api/items/:id
 */
exports.updateItem = async (req, res) => {
  const transaction = await sequelize.transaction();
  try {
    const { id } = req.params;
    const { name, stock_available, item_type_id, purchase_date } = req.body;

    // 1. Find the item
    const item = await Item.findByPk(id, { transaction });
    if (!item) {
      await transaction.rollback();
      return res.status(404).json({
        success: false,
        message: `Item with ID ${id} not found`,
      });
    }

    // 2. Update item details
    item.name = name;
    item.stock_available = stock_available;
    item.item_type_id = parseInt(item_type_id, 10);
    await item.save({ transaction });

    // 3. Update the purchase date for this item's purchase
    const purchase = await Purchase.findByPk(item.purchase_id, { transaction });
    if (purchase && purchase_date) {
      purchase.purchase_date = purchase_date;
      await purchase.save({ transaction });
    }

    // Commit transaction
    await transaction.commit();

    // Refetch item with joins for client response
    const updatedItem = await Item.findByPk(id, {
      include: [
        {
          model: ItemType,
          as: "itemType",
          attributes: ["type_name"],
        },
        {
          model: Purchase,
          as: "purchase",
          attributes: ["purchase_date"],
        },
      ],
    });

    res.status(200).json({
      success: true,
      message: "Item updated successfully",
      data: updatedItem,
    });
  } catch (error) {
    await transaction.rollback();
    res.status(500).json({
      success: false,
      message: "Failed to update item",
      error: error.message,
    });
  }
};

/**
 * Delete Item
 * DELETE /api/items/:id
 */
exports.deleteItem = async (req, res) => {
  try {
    const { id } = req.params;

    const item = await Item.findByPk(id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: `Item with ID ${id} not found`,
      });
    }

    const purchaseId = item.purchase_id;

    // Delete the item
    await item.destroy();

    // Cleanup: Check if there are other items in the same purchase.
    // If not, we can delete the purchase to keep the DB clean.
    const remainingItems = await Item.count({ where: { purchase_id: purchaseId } });
    if (remainingItems === 0) {
      await Purchase.destroy({ where: { id: purchaseId } });
    }

    res.status(200).json({
      success: true,
      message: "Item deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete item",
      error: error.message,
    });
  }
};

/**
 * Get All Item Types (Dropdown helper)
 * GET /api/item-types
 */
exports.getItemTypes = async (req, res) => {
  try {
    const types = await ItemType.findAll({
      order: [["type_name", "ASC"]],
    });
    res.status(200).json({
      success: true,
      data: types,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch item types",
      error: error.message,
    });
  }
};
