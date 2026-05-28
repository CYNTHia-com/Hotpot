import sqlite3 from 'sqlite3';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import bcrypt from 'bcryptjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dbPath = join(__dirname, 'database.sqlite');

// Connect to SQLite local database file
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening SQLite database:', err.message);
  } else {
    console.log('Connected successfully to local SQLite database at:', dbPath);
    initializeTables();
  }
});

// Helper function to run sqlite queries as promises
export const query = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
};

export const run = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve({ id: this.lastID, changes: this.changes });
    });
  });
};

export const get = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
};

// Create tables and seed initial records if they don't exist
async function initializeTables() {
  try {
    // 1. Create Users Table (Level 2 Objectives)
    await run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role TEXT NOT NULL DEFAULT 'user'
      )
    `);

    // 2. Create Products Table (Level 1 Objectives)
    await run(`
      CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        price REAL NOT NULL,
        description TEXT,
        category TEXT NOT NULL
      )
    `);

    // Seed Admin and default user if database is completely new
    const userCount = await get("SELECT COUNT(*) as count FROM users");
    if (userCount.count === 0) {
      const adminPass = await bcrypt.hash('admin123', 10);
      const userPass = await bcrypt.hash('user123', 10);

      await run(
        "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
        ['System Admin', 'admin@hotpot.com', adminPass, 'admin']
      );
      await run(
        "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
        ['Cynthia Ngabire', 'cynthia@hotpot.com', userPass, 'user']
      );
      console.log('Seeded default Admin and User records.');
    }

    // Seed default products if empty
    const productCount = await get("SELECT COUNT(*) as count FROM products");
    if (productCount.count === 0) {
      await run(
        "INSERT INTO products (name, price, description, category) VALUES (?, ?, ?, ?)",
        ['Premium Beef Shawarma Wrap', 5500, 'Juicy grilled beef wrap with signature sauce', 'Food']
      );
      await run(
        "INSERT INTO products (name, price, description, category) VALUES (?, ?, ?, ?)",
        ['Double Cheese Hotpot Combo', 8900, 'Special double cheese melted combo tray', 'Food']
      );
      await run(
        "INSERT INTO products (name, price, description, category) VALUES (?, ?, ?, ?)",
        ['Cold Mango Smoothie', 2500, 'Fresh organic cold blended mango fruit drink', 'Drinks']
      );
      console.log('Seeded default Products records.');
    }
  } catch (err) {
    console.error('Error seeding local database:', err.message);
  }
}

export default db;
