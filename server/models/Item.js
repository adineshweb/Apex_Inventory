module.exports = (sequelize, DataTypes) => {
  const Item = sequelize.define("Item", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    stock_available: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      allowNull: false,
    },
    item_type_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    purchase_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  }, {
    tableName: "items",
    timestamps: true, // Includes createdAt and updatedAt automatically
  });

  Item.associate = (models) => {
    // An Item belongs to an ItemType
    Item.belongsTo(models.ItemType, {
      foreignKey: "item_type_id",
      as: "itemType",
    });

    // An Item belongs to a Purchase
    Item.belongsTo(models.Purchase, {
      foreignKey: "purchase_id",
      as: "purchase",
    });
  };

  return Item;
};
