module.exports = (sequelize, DataTypes) => {
  const Purchase = sequelize.define("Purchase", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    purchase_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
  }, {
    tableName: "purchases",
    timestamps: false,
  });

  Purchase.associate = (models) => {
    // One Purchase can contain many Items
    Purchase.hasMany(models.Item, {
      foreignKey: "purchase_id",
      as: "items",
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });
  };

  return Purchase;
};
