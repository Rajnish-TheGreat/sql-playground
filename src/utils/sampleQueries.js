export const SAMPLE_QUERIES = {
  employees: [
    {
      name: 'All Employees',
      description: 'Select all employees with their departments',
      query: `SELECT e.id, e.first_name, e.last_name, e.email, d.name as department, e.salary
FROM employees e
LEFT JOIN departments d ON e.department_id = d.id
ORDER BY e.last_name;`
    },
    {
      name: 'Employees by Department',
      description: 'Count employees in each department',
      query: `SELECT d.name as department, COUNT(e.id) as employee_count, AVG(e.salary) as avg_salary
FROM departments d
LEFT JOIN employees e ON d.id = e.department_id
GROUP BY d.id
ORDER BY employee_count DESC;`
    },
    {
      name: 'High Earners',
      description: 'Employees earning more than $90,000',
      query: `SELECT first_name, last_name, salary, hire_date
FROM employees
WHERE salary > 90000
ORDER BY salary DESC;`
    },
    {
      name: 'Salary History',
      description: 'Salary changes over time',
      query: `SELECT e.first_name, e.last_name, s.amount, s.effective_date
FROM salaries s
JOIN employees e ON s.employee_id = e.id
ORDER BY s.effective_date DESC;`
    },
    {
      name: 'Department Summary',
      description: 'Department statistics',
      query: `SELECT 
    d.name as department,
    d.location,
    COUNT(e.id) as total_employees,
    MIN(e.salary) as min_salary,
    MAX(e.salary) as max_salary,
    AVG(e.salary) as avg_salary
FROM departments d
LEFT JOIN employees e ON d.id = e.department_id
GROUP BY d.id;`
    }
  ],
  ecommerce: [
    {
      name: 'All Products',
      description: 'View all products with categories',
      query: `SELECT p.id, p.name, c.name as category, p.price, p.stock, p.rating
FROM products p
LEFT JOIN categories c ON p.category_id = c.id
ORDER BY p.rating DESC;`
    },
    {
      name: 'Top Selling Products',
      description: 'Products by order volume',
      query: `SELECT p.name, COUNT(o.id) as order_count, SUM(o.quantity) as total_sold, SUM(o.total_price) as revenue
FROM products p
JOIN orders o ON p.id = o.product_id
GROUP BY p.id
ORDER BY revenue DESC;`
    },
    {
      name: 'Customer Orders',
      description: 'Customer purchase history',
      query: `SELECT c.name as customer, c.city, c.country, COUNT(o.id) as order_count, SUM(o.total_price) as total_spent
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id
GROUP BY c.id
ORDER BY total_spent DESC;`
    },
    {
      name: 'Low Stock Alert',
      description: 'Products with low inventory',
      query: `SELECT name, stock, price
FROM products
WHERE stock < 100
ORDER BY stock ASC;`
    },
    {
      name: 'Sales by Category',
      description: 'Revenue breakdown by category',
      query: `SELECT 
    c.name as category,
    COUNT(DISTINCT p.id) as product_count,
    COUNT(o.id) as order_count,
    SUM(o.total_price) as total_revenue
FROM categories c
LEFT JOIN products p ON c.id = p.category_id
LEFT JOIN orders o ON p.id = o.product_id
GROUP BY c.id
ORDER BY total_revenue DESC;`
    },
    {
      name: 'Recent Orders',
      description: 'Latest orders with details',
      query: `SELECT 
    o.order_date,
    c.name as customer,
    p.name as product,
    o.quantity,
    o.total_price
FROM orders o
JOIN customers c ON o.customer_id = c.id
JOIN products p ON o.product_id = p.id
ORDER BY o.order_date DESC
LIMIT 10;`
    }
  ],
  learning: [
    {
      name: 'Basic SELECT',
      description: 'Simple query to get all records',
      query: `-- Select all columns from a table
SELECT * FROM employees;`
    },
    {
      name: 'WHERE Clause',
      description: 'Filter rows with conditions',
      query: `-- Filter employees by department
SELECT first_name, last_name, salary
FROM employees
WHERE department_id = 1;`
    },
    {
      name: 'ORDER BY',
      description: 'Sort results',
      query: `-- Sort employees by salary (highest first)
SELECT first_name, last_name, salary
FROM employees
ORDER BY salary DESC;`
    },
    {
      name: 'LIMIT',
      description: 'Limit number of results',
      query: `-- Get top 5 highest paid employees
SELECT first_name, last_name, salary
FROM employees
ORDER BY salary DESC
LIMIT 5;`
    },
    {
      name: 'Aggregate Functions',
      description: 'COUNT, SUM, AVG, MIN, MAX',
      query: `-- Calculate salary statistics
SELECT 
    COUNT(*) as total_employees,
    SUM(salary) as total_salary,
    AVG(salary) as average_salary,
    MIN(salary) as min_salary,
    MAX(salary) as max_salary
FROM employees;`
    },
    {
      name: 'GROUP BY',
      description: 'Group rows and aggregate',
      query: `-- Count employees per department
SELECT department_id, COUNT(*) as employee_count
FROM employees
GROUP BY department_id;`
    },
    {
      name: 'INNER JOIN',
      description: 'Join two tables',
      query: `-- Join employees with departments
SELECT e.first_name, e.last_name, d.name as department
FROM employees e
INNER JOIN departments d ON e.department_id = d.id;`
    },
    {
      name: 'LEFT JOIN',
      description: 'Include all rows from left table',
      query: `-- Get all departments and their employee count
SELECT d.name, COUNT(e.id) as employee_count
FROM departments d
LEFT JOIN employees e ON d.id = e.department_id
GROUP BY d.id;`
    },
    {
      name: 'HAVING Clause',
      description: 'Filter grouped results',
      query: `-- Departments with more than 1 employee
SELECT d.name, COUNT(e.id) as employee_count
FROM departments d
LEFT JOIN employees e ON d.id = e.department_id
GROUP BY d.id
HAVING employee_count > 1;`
    },
    {
      name: 'Subquery',
      description: 'Query within a query',
      query: `-- Employees earning above average
SELECT first_name, last_name, salary
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);`
    }
  ]
};

export function getSampleQueries(database = 'employees') {
  return SAMPLE_QUERIES[database] || [];
}
