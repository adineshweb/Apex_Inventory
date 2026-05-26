module.exports = (sequelize, DataTypes) => {
  const ItemType = sequelize.define("ItemType", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    type_name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
  }, {
    tableName: "item_types",
    timestamps: false, // Schema description doesn't require timestamps for categories
  });

  ItemType.associate = (models) => {
    // One ItemType has many Items
    ItemType.hasMany(models.Item, {
      foreignKey: "item_type_id",
      as: "items",
    });
  };

  return ItemType;
};
