const { Sequelize } = require("sequelize");
const mysql = require("mysql2/promise");
require("dotenv").config();

const host = process.env.DB_HOST || "localhost";
const port = process.env.DB_PORT || 3306;
const user = process.env.DB_USER || "root";
const password = process.env.DB_PASS || "";
const database = process.env.DB_NAME || "inventory_db";

/**
 * Automatically creates the database if it does not exist.
 * This runs before Sequelize attempts to connect.
 */
async function ensureDatabaseExists() {
  try {
    const connection = await mysql.createConnection({
      host,
      port,
      user,
      password,
    });
    
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${database}\`;`);
    await connection.end();
    console.log(`[Database] Verification successful. Database "${database}" exists or was created.`);
  } catch (err) {
    console.warn(`[Database Warning] Unable to auto-create database: ${err.message}. Connection to Sequelize might fail if database doesn't exist.`);
  }
}

const sequelize = new Sequelize(database, user, password, {
  host,
  port,
  dialect: "mysql",
  logging: false, // Set to console.log to debug SQL queries
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
});

module.exports = {
  sequelize,
  ensureDatabaseExists,
};
