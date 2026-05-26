const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const db = {};

// Import model definitions
db.ItemType = require("./ItemType")(sequelize, DataTypes);
db.Purchase = require("./Purchase")(sequelize, DataTypes);
db.Item = require("./Item")(sequelize, DataTypes);

// Configure model associations
Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;

module.exports = db;
