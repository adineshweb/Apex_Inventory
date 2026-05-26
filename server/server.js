const app = require("./app");
const { ensureDatabaseExists, sequelize } = require("./config/db");
const { ItemType } = require("./models");
require("dotenv").config();

const PORT = process.env.PORT || 5000;

// Seed data function
async function seedItemTypes() {
  const defaultTypes = [
    { type_name: "Electronics" },
    { type_name: "Furniture" },
    { type_name: "Clothing" },
    { type_name: "Office Supplies" },
    { type_name: "Food & Beverages" },
  ];

  try {
    for (const type of defaultTypes) {
      await ItemType.findOrCreate({
        where: { type_name: type.type_name },
        defaults: type,
      });
    }
    console.log("[Database] Default item types seeded successfully.");
  } catch (error) {
    console.error("[Database Error] Failed to seed default item types:", error.message);
  }
}

// Start Server Wrapper
async function startServer() {
  try {
    // 1. Ensure the MySQL database exists
    await ensureDatabaseExists();

    // 2. Test Sequelize connection & sync models
    await sequelize.authenticate();
    console.log("[Database] Sequelize connected to MySQL successfully.");

    // Sync database (safe for development)
    await sequelize.sync({ alter: true });
    console.log("[Database] Models synced successfully.");

    // 3. Seed initial categories
    await seedItemTypes();

    // 4. Start listening
    app.listen(PORT, () => {
      console.log(`================================================`);
      console.log(`🚀 Server running in dev mode on port ${PORT}`);
      console.log(`👉 Health check: http://localhost:${PORT}/health`);
      console.log(`================================================`);
    });
  } catch (err) {
    console.error("❌ Critical: Server failed to start:", err.message);
    process.exit(1);
  }
}

startServer();
