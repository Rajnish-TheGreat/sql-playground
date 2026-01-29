import initSqlJs from 'sql.js';

let SQL = null;
let db = null;

// Initialize SQL.js
export async function initDatabase() {
  if (!SQL) {
    SQL = await initSqlJs({
      locateFile: file => `https://sql.js.org/dist/${file}`
    });
  }
  
  if (!db) {
    db = new SQL.Database();
  }
  
  return db;
}

// Execute a SQL query
export function executeQuery(query) {
  if (!db) {
    throw new Error('Database not initialized');
  }

  try {
    const results = [];
    
    // Execute the query
    const statements = db.exec(query);
    
    // Format results
    statements.forEach(statement => {
      const { columns, values } = statement;
      
      const rows = values.map(row => {
        const rowObject = {};
        columns.forEach((col, index) => {
          rowObject[col] = row[index];
        });
        return rowObject;
      });
      
      results.push({
        columns,
        rows,
        rowCount: rows.length
      });
    });
    
    return {
      success: true,
      results,
      message: results.length === 0 ? 'Query executed successfully' : `Returned ${results[0]?.rowCount || 0} row(s)`
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
      message: `Error: ${error.message}`
    };
  }
}

// Get all tables in the database
export function getTables() {
  if (!db) {
    return [];
  }

  try {
    const result = db.exec(`
      SELECT name, sql 
      FROM sqlite_master 
      WHERE type='table' AND name NOT LIKE 'sqlite_%'
      ORDER BY name
    `);
    
    if (result.length === 0 || result[0].values.length === 0) {
      return [];
    }
    
    return result[0].values.map(([name, sql]) => ({
      name,
      sql
    }));
  } catch (error) {
    console.error('Error getting tables:', error);
    return [];
  }
}

// Get columns for a specific table
export function getTableInfo(tableName) {
  if (!db) {
    return { columns: [], rowCount: 0 };
  }

  try {
    // Get column information
    const result = db.exec(`PRAGMA table_info(${tableName})`);
    
    if (result.length === 0) {
      return { columns: [], rowCount: 0 };
    }
    
    const columns = result[0].values.map(row => ({
      cid: row[0],
      name: row[1],
      type: row[2],
      notNull: row[3] === 1,
      defaultValue: row[4],
      primaryKey: row[5] === 1
    }));
    
    // Get row count
    const countResult = db.exec(`SELECT COUNT(*) as count FROM ${tableName}`);
    const rowCount = countResult[0]?.values[0][0] || 0;
    
    return { columns, rowCount };
  } catch (error) {
    console.error('Error getting table info:', error);
    return { columns: [], rowCount: 0 };
  }
}

// Load a sample database
export async function loadSampleDatabase(type = 'employees') {
  await initDatabase();
  
  if (type === 'employees') {
    loadEmployeesDatabase();
  } else if (type === 'ecommerce') {
    loadEcommerceDatabase();
  }
  
  return getTables();
}

// Sample: Employees Database
function loadEmployeesDatabase() {
  // Drop existing tables if any
  try {
    db.exec('DROP TABLE IF EXISTS employees');
    db.exec('DROP TABLE IF EXISTS departments');
    db.exec('DROP TABLE IF EXISTS salaries');
  } catch (e) {
    // Ignore errors
  }

  // Create tables
  db.exec(`
    CREATE TABLE departments (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      location TEXT
    );
    
    CREATE TABLE employees (
      id INTEGER PRIMARY KEY,
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      email TEXT UNIQUE,
      department_id INTEGER,
      hire_date TEXT,
      salary REAL,
      FOREIGN KEY (department_id) REFERENCES departments(id)
    );
    
    CREATE TABLE salaries (
      id INTEGER PRIMARY KEY,
      employee_id INTEGER,
      amount REAL,
      effective_date TEXT,
      FOREIGN KEY (employee_id) REFERENCES employees(id)
    );
  `);

  // Insert sample data
  db.exec(`
    INSERT INTO departments (name, location) VALUES
      ('Engineering', 'San Francisco'),
      ('Marketing', 'New York'),
      ('Sales', 'Los Angeles'),
      ('HR', 'Chicago'),
      ('Finance', 'Boston');
    
    INSERT INTO employees (first_name, last_name, email, department_id, hire_date, salary) VALUES
      ('John', 'Doe', 'john.doe@company.com', 1, '2020-01-15', 95000),
      ('Jane', 'Smith', 'jane.smith@company.com', 1, '2019-03-22', 105000),
      ('Mike', 'Johnson', 'mike.j@company.com', 2, '2021-06-10', 75000),
      ('Sarah', 'Williams', 'sarah.w@company.com', 2, '2020-11-05', 82000),
      ('Tom', 'Brown', 'tom.brown@company.com', 3, '2018-07-30', 88000),
      ('Emily', 'Davis', 'emily.d@company.com', 3, '2022-02-14', 72000),
      ('David', 'Wilson', 'david.w@company.com', 4, '2017-09-20', 78000),
      ('Lisa', 'Martinez', 'lisa.m@company.com', 5, '2019-12-01', 92000);
    
    INSERT INTO salaries (employee_id, amount, effective_date) VALUES
      (1, 85000, '2020-01-15'),
      (1, 95000, '2021-01-15'),
      (2, 95000, '2019-03-22'),
      (2, 105000, '2020-03-22'),
      (3, 70000, '2021-06-10'),
      (3, 75000, '2022-06-10'),
      (4, 75000, '2020-11-05'),
      (4, 82000, '2021-11-05');
  `);
}

// Sample: E-commerce Database
function loadEcommerceDatabase() {
  try {
    db.exec('DROP TABLE IF EXISTS products');
    db.exec('DROP TABLE IF EXISTS categories');
    db.exec('DROP TABLE IF EXISTS orders');
    db.exec('DROP TABLE IF EXISTS customers');
  } catch (e) {
    // Ignore errors
  }

  db.exec(`
    CREATE TABLE categories (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT
    );
    
    CREATE TABLE products (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      category_id INTEGER,
      price REAL,
      stock INTEGER,
      rating REAL,
      FOREIGN KEY (category_id) REFERENCES categories(id)
    );
    
    CREATE TABLE customers (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE,
      city TEXT,
      country TEXT
    );
    
    CREATE TABLE orders (
      id INTEGER PRIMARY KEY,
      customer_id INTEGER,
      product_id INTEGER,
      quantity INTEGER,
      total_price REAL,
      order_date TEXT,
      FOREIGN KEY (customer_id) REFERENCES customers(id),
      FOREIGN KEY (product_id) REFERENCES products(id)
    );
  `);

  db.exec(`
    INSERT INTO categories (name, description) VALUES
      ('Electronics', 'Electronic devices and accessories'),
      ('Clothing', 'Apparel and fashion items'),
      ('Books', 'Physical and digital books'),
      ('Home & Garden', 'Home improvement and gardening');
    
    INSERT INTO products (name, category_id, price, stock, rating) VALUES
      ('Laptop Pro 15', 1, 1299.99, 45, 4.5),
      ('Wireless Mouse', 1, 29.99, 150, 4.2),
      ('USB-C Cable', 1, 19.99, 200, 4.7),
      ('Cotton T-Shirt', 2, 24.99, 500, 4.3),
      ('Denim Jeans', 2, 59.99, 200, 4.4),
      ('JavaScript Guide', 3, 39.99, 80, 4.8),
      ('Python Basics', 3, 34.99, 100, 4.6),
      ('Garden Hose', 4, 44.99, 75, 4.1);
    
    INSERT INTO customers (name, email, city, country) VALUES
      ('Alice Johnson', 'alice@email.com', 'Seattle', 'USA'),
      ('Bob Smith', 'bob@email.com', 'London', 'UK'),
      ('Carol White', 'carol@email.com', 'Toronto', 'Canada'),
      ('Dan Brown', 'dan@email.com', 'Sydney', 'Australia');
    
    INSERT INTO orders (customer_id, product_id, quantity, total_price, order_date) VALUES
      (1, 1, 1, 1299.99, '2024-01-15'),
      (1, 2, 2, 59.98, '2024-01-15'),
      (2, 4, 3, 74.97, '2024-01-16'),
      (3, 6, 1, 39.99, '2024-01-17'),
      (4, 1, 1, 1299.99, '2024-01-18'),
      (2, 5, 2, 119.98, '2024-01-19');
  `);
}

// Export database as SQL
export function exportAsSQL() {
  if (!db) {
    return '';
  }
  
  const tables = getTables();
  let sql = '-- SQL Database Export\n\n';
  
  tables.forEach(table => {
    sql += `-- Table: ${table.name}\n`;
    sql += `${table.sql};\n\n`;
    
    // Export data
    const result = db.exec(`SELECT * FROM ${table.name}`);
    if (result.length > 0 && result[0].values.length > 0) {
      const { columns, values } = result[0];
      
      values.forEach(row => {
        const valueStr = row.map(val => {
          if (val === null) return 'NULL';
          if (typeof val === 'string') return `'${val.replace(/'/g, "''")}'`;
          return val;
        }).join(', ');
        
        sql += `INSERT INTO ${table.name} VALUES (${valueStr});\n`;
      });
      
      sql += '\n';
    }
  });
  
  return sql;
}

// Get database instance
export function getDatabase() {
  return db;
}
