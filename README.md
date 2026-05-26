# Apex Inventory Management System

A full-stack Inventory Management application built using the **MERN-style** architecture with React (Vite) on the frontend, Node.js + Express.js on the backend, and MySQL database integrated using Sequelize ORM.

---

## Technical Stack & Features

- **Frontend**: React.js (Vite) with a custom premium dark-themed design system, featuring glassmorphism, responsive grid layouts, and dynamic animations. Uses Axios for backend communications.
- **Backend**: Node.js, Express.js with a modular MVC directory structure, database transactions for multi-item queries, and global error interceptors.
- **Database & ORM**: MySQL database, with relationships managed through Sequelize ORM.
- **Validation**: Strict schema-level backend checks using `express-validator`.
- **Dynamic Multi-Item Forms**: Add, edit, or delete multiple items in a single purchase with live state updates and validation.
- **Auto Database & Seeding**: The server automatically creates the database if it doesn't exist and seeds default inventory categories (`Electronics`, `Furniture`, `Clothing`, `Office Supplies`, `Food & Beverages`).

---

## Directory Structure

```
inventory-management/
│
├── client/                         # React Frontend (Vite)
│   ├── public/
│   └── src/
│       ├── api/
│       │   └── itemApi.js          # Axios API communication methods
│       ├── components/
│       │   ├── ItemForm.jsx        # Dynamic multi-item purchase logger
│       │   ├── ItemTable.jsx       # Inventory grid with filter/sort/edit/delete
│       │   └── Navbar.jsx          # Title header and live status statistics
│       ├── pages/
│       │   └── Home.jsx            # Core dashboard landing page
│       ├── styles/
│       │   └── app.css             # Polished CSS styles (Design system)
│       ├── App.jsx
│       ├── index.css               # Empty placeholder CSS to avoid conflicts
│       └── main.jsx
│
├── server/                         # Express Backend
│   ├── config/
│   │   └── db.js                   # Database auto-creation & Sequelize init
│   ├── controllers/
│   │   └── itemController.js       # CRUD & Seeding Controllers (Transactions)
│   ├── middleware/
│   │   └── validationMiddleware.js # Form validation interceptor
│   ├── models/
│   │   ├── Item.js                 # Item database definition
│   │   ├── ItemType.js             # ItemType database definition
│   │   ├── Purchase.js             # Purchase database definition
│   │   └── index.js                # Relationships & associations
│   ├── routes/
│   │   └── itemRoutes.js           # REST API endpoints mapping
│   ├── validations/
│   │   └── itemValidation.js       # Input sanitization and rules
│   ├── app.js                      # Express App middlewares config
│   └── server.js                   # Server bootstrapper & seeder
│
├── database/
│   └── schema.sql                  # Reference schema SQL queries
│
├── .env                            # Environment variables (Root)
├── package.json                    # Root script manager (concurrently)
└── README.md                       # Project documentation
```

---

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **POST** | `/api/items` | Logs a new purchase (with multiple items) |
| **GET** | `/api/items` | Fetches all items with relational JOIN details |
| **GET** | `/api/item-types` | Fetches all item types for dropdowns |
| **PUT** | `/api/items/:id` | Updates an item name, category, stock, and purchase date |
| **DELETE** | `/api/items/:id` | Deletes an item and cleans up empty purchases |

---

## Setup & Running Instructions

### 1. Prerequisites
- **Node.js** (v18 or higher recommended)
- **MySQL Server** running locally (default port `3306`)

### 2. Configure Environment Variables
Create or verify the `.env` file at the **root** folder and **server** folder (it has been created for you with defaults):
```env
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASS=
DB_NAME=inventory_db
```
*Note: Adjust `DB_USER` and `DB_PASS` to match your local MySQL server setup.*

### 3. Launching the Application
You do **not** need to create the database manually. The backend uses the `mysql2` driver to verify and execute `CREATE DATABASE IF NOT EXISTS inventory_db` automatically upon starting the server.

From the root project folder:

#### Run installation (if not done yet):
```bash
npm run install:all
```

#### Run both frontend and backend concurrently in dev mode:
```bash
npm run dev
```

This will run:
- **Backend API Server**: [http://localhost:5000](http://localhost:5000)
- **Frontend App**: [http://localhost:5173](http://localhost:5173) (Vite default dev port)

Now, simply open [http://localhost:5173](http://localhost:5173) in your browser to interact with the application!
