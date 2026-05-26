-- SQL Schema for Inventory Management System
-- Database Name: inventory_db

-- Table 1: item_types
CREATE TABLE IF NOT EXISTS item_types (
    id INT PRIMARY KEY AUTO_INCREMENT,
    type_name VARCHAR(100) NOT NULL
);

-- Table 2: purchases
CREATE TABLE IF NOT EXISTS purchases (
    id INT PRIMARY KEY AUTO_INCREMENT,
    purchase_date DATE NOT NULL
);

-- Table 3: items
CREATE TABLE IF NOT EXISTS items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    stock_available BOOLEAN DEFAULT FALSE,
    item_type_id INT,
    purchase_id INT,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (item_type_id)
        REFERENCES item_types(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,

    FOREIGN KEY (purchase_id)
        REFERENCES purchases(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);

-- Seed Initial Item Types (Categories)
INSERT INTO item_types (type_name) VALUES 
('Electronics'),
('Furniture'),
('Clothing'),
('Office Supplies'),
('Food & Beverages')
ON DUPLICATE KEY UPDATE type_name=type_name;
