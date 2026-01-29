# 🗄️ SQL Playground

> **Professional SQL Learning & Testing Tool with Data Visualization**

An interactive, browser-based SQL playground for learning SQL, testing queries, and visualizing data - all without any backend setup!

![Status](https://img.shields.io/badge/Status-Live-success)
![Node Version](https://img.shields.io/badge/node-%3E%3D16-brightgreen)

[Quick Start](#-quick-start) • [Features](#-features) • [Screenshots](#-screenshots) • [Tech Stack](#️-tech-stack)

---

## ✨ Features

### 🎯 **Core Functionality**
- **In-Browser SQL Database** - Powered by SQL.js (SQLite compiled to WebAssembly)
- **Monaco Editor** - VS Code's editor with SQL syntax highlighting
- **Real-time Query Execution** - Instant results with no server required
- **Schema Explorer** - Visual database browser with table details
- **Data Visualization** - Auto-generate bar, line, and pie charts
- **Sample Databases** - Pre-loaded Employees and E-commerce databases

### 📊 **Data Visualization**
- **Auto-detect chart types** based on data
- **Bar Charts** - Compare values across categories
- **Line Charts** - Track trends over time
- **Pie Charts** - Show proportional data
- **Responsive charts** that adapt to screen size

### 💾 **Import/Export**
- **Export Results** - JSON, CSV, Markdown formats
- **Export Database** - Download entire database as SQL
- **Code Generation** - Generate code in 5 languages:
  - Python (sqlite3)
  - Node.js (sqlite3)
  - PHP (PDO)
  - Java (JDBC)
  - C# (SQLite)

### 📚 **Learning Features**
- **30+ Sample Queries** - Learn by example
- **Query Templates** - Common SQL patterns
- **Learning Mode** - Basic to advanced SQL tutorials
- **Instant Feedback** - See results immediately

### 🎨 **Professional UI**
- **Clean Design** - No distractions, focus on SQL
- **Dark Mode** - Easy on the eyes
- **Three-Panel Layout** - Schema | Editor | Results
- **Responsive** - Works on all screen sizes
- **Keyboard Shortcuts** - Ctrl+Enter to run queries

---

## 🚀 Quick Start

### Installation
```bash
cd sql-playground
npm install
npm run dev
```

Visit: **http://localhost:5173**

### Building for Production
```bash
npm run build
npm run preview
```

---

## 🎯 How to Use

### 1. **Select a Database**
- Choose from **Employees** or **E-commerce** sample databases
- Browse tables in the Schema Explorer (left panel)
- Click on tables to see structure and row counts

### 2. **Write & Execute SQL**
- Write SQL in the Monaco editor (center panel)
- Click "Run" or press **Ctrl+Enter** to execute
- Use "Samples" button for pre-written queries

### 3. **View Results**
- Results appear in the right panel
- Toggle between **Table** and **Chart** views
- Export results as JSON, CSV, or Markdown

### 4. **Generate Code**
- Click "Code" button in header
- Select your programming language
- Download ready-to-use code

---

## 📸 Screenshots

### Main Interface
```
┌─────────────────────────────────────────────────────────────────┐
│ SQL Playground                         [Employees▾] [Export] [⚡]│
├──────────────┬──────────────────────┬──────────────────────────┤
│ Schema       │ SQL Editor           │ Results                  │
│              │                      │                          │
│ 📊 employees │ SELECT * FROM        │ ┌─────┬──────┬─────┐   │
│    - id      │   employees          │ │ id  │ name │ ... │   │
│    - name    │ WHERE salary > 90000;│ │  1  │ John │ ... │   │
│    - salary  │                      │ │  2  │ Jane │ ... │   │
│              │ [▶ Run] [Samples]    │ └─────┴──────┴─────┘   │
│ 📊 depts     │                      │ [Table] [Chart] [Export]│
└──────────────┴──────────────────────┴──────────────────────────┘
```

---

## 🛠️ Tech Stack

- **React 18** - UI framework
- **Vite 4** - Build tool & dev server
- **SQL.js** - SQLite compiled to WebAssembly
- **Monaco Editor** - VS Code's code editor
- **Recharts** - Data visualization
- **Tailwind CSS 3** - Utility-first styling
- **Lucide React** - Professional icons
- **PapaParse** - CSV export

---

## 📁 Project Structure

```
sql-playground/
├── src/
│   ├── components/
│   │   ├── SchemaExplorer.jsx      # Database schema browser
│   │   ├── SQLEditor.jsx           # Monaco code editor
│   │   ├── ResultsViewer.jsx       # Query results display
│   │   └── DataVisualization.jsx   # Charts and graphs
│   ├── utils/
│   │   ├── database.js             # SQL.js wrapper
│   │   ├── exportUtils.js          # Export & code generation
│   │   └── sampleQueries.js        # Query templates
│   ├── App.jsx                     # Main application
│   ├── main.jsx                    # Entry point
│   └── index.css                   # Global styles
├── dist/                           # Production build
├── README.md                       # This file
├── package.json                    # Dependencies
└── vite.config.js                  # Vite configuration
```

---

## 📚 Sample Databases

### 👥 Employees Database
- **Tables**: employees, departments, salaries
- **8 employees** across 5 departments
- **Sample Queries**: Salary analysis, department stats, joins

### 🛒 E-commerce Database
- **Tables**: products, categories, customers, orders
- **8 products**, 4 categories, 4 customers
- **Sample Queries**: Sales reports, inventory, customer analytics

---

## 💡 Sample Queries

### Basic Queries
```sql
-- Get all employees
SELECT * FROM employees;

-- Filter by salary
SELECT first_name, last_name, salary
FROM employees
WHERE salary > 90000;
```

### Joins
```sql
-- Employees with departments
SELECT e.first_name, e.last_name, d.name as department
FROM employees e
INNER JOIN departments d ON e.department_id = d.id;
```

### Aggregations
```sql
-- Department statistics
SELECT 
    d.name,
    COUNT(e.id) as employee_count,
    AVG(e.salary) as avg_salary
FROM departments d
LEFT JOIN employees e ON d.id = e.department_id
GROUP BY d.id;
```

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+Enter` | Execute query |
| `Ctrl+/` | Toggle comment |
| `Ctrl+S` | Save (browser default) |

---

## 🎓 Learning SQL

Perfect for:
- **Beginners** - Learn SQL basics with sample queries
- **Students** - Practice for exams or assignments
- **Developers** - Test queries before production
- **Data Analysts** - Prototype data transformations
- **Teachers** - Demonstrate SQL concepts

### Learning Path
1. Start with **Basic SELECT** queries
2. Learn **WHERE** clauses and filtering
3. Practice **JOINs** between tables
4. Master **GROUP BY** and aggregations
5. Advanced: **Subqueries** and **HAVING**

---

## 🚀 Performance

- **Bundle Size**: 652 KB (199 KB gzipped)
- **Initial Load**: < 3 seconds
- **Query Execution**: < 100ms for most queries
- **No Server Required**: Runs entirely in browser

---

## 🌐 Browser Support

- ✅ Chrome/Edge 90+ (Recommended)
- ✅ Firefox 88+
- ✅ Safari 14+
- ⚠️ Requires WebAssembly support

---

## 🎯 Use Cases

### For Students
- Learn SQL without installing databases
- Practice for certifications
- Work on homework assignments
- Understand query execution

### For Developers
- Test SQL queries quickly
- Prototype data models
- Debug query logic
- Generate code snippets

### For Data Analysts
- Explore data structures
- Create visualizations
- Test hypotheses
- Share SQL knowledge

### For Teachers
- Live SQL demonstrations
- Interactive lessons
- No setup required
- Share with students instantly

---

## 🔧 Advanced Features

### Custom Databases
```javascript
// You can load your own SQL data
import { initDatabase, executeQuery } from './utils/database';

await initDatabase();
executeQuery(`
  CREATE TABLE my_table (
    id INTEGER PRIMARY KEY,
    name TEXT
  );
`);
```

### Export & Import
- Export entire database as SQL file
- Import data via SQL INSERT statements
- Generate application code in multiple languages

---

## 🐛 Troubleshooting

### Port already in use?
```bash
# Kill process on port 5173
lsof -ti:5173 | xargs kill -9
```

### Build fails?
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### SQL.js not loading?
- Check browser console for errors
- Ensure WebAssembly is supported
- Try in a different browser

---

## 📄 License

MIT License - Free to use and modify

---

## 🤝 Made for Hack Club

This project showcases:
- ✅ Advanced web technologies (WebAssembly, Monaco)
- ✅ Professional design principles
- ✅ Educational value (learning SQL)
- ✅ Practical utility (testing queries)

---

## 🎉 Try It Now!

**Visit:** http://localhost:5173

**Quick Test:**
```sql
-- Try this query
SELECT 
    d.name as department,
    COUNT(e.id) as employees,
    AVG(e.salary) as avg_salary
FROM departments d
LEFT JOIN employees e ON d.id = e.department_id
GROUP BY d.id
ORDER BY avg_salary DESC;
```

---

**Made with ❤️ for Hack Club Challenge**  
