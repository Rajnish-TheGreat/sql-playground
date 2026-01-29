import Papa from 'papaparse';

// Export query results as JSON
export function exportAsJSON(results) {
  if (!results || !results.rows || results.rows.length === 0) {
    return JSON.stringify([], null, 2);
  }
  
  return JSON.stringify(results.rows, null, 2);
}

// Export query results as CSV
export function exportAsCSV(results) {
  if (!results || !results.rows || results.rows.length === 0) {
    return '';
  }
  
  return Papa.unparse(results.rows);
}

// Export query results as Markdown table
export function exportAsMarkdown(results) {
  if (!results || !results.rows || results.rows.length === 0) {
    return '';
  }
  
  const { columns, rows } = results;
  
  // Header row
  let markdown = '| ' + columns.join(' | ') + ' |\n';
  
  // Separator row
  markdown += '| ' + columns.map(() => '---').join(' | ') + ' |\n';
  
  // Data rows
  rows.forEach(row => {
    const values = columns.map(col => {
      const val = row[col];
      if (val === null) return 'NULL';
      return String(val);
    });
    markdown += '| ' + values.join(' | ') + ' |\n';
  });
  
  return markdown;
}

// Generate code for different languages
export function generateCode(query, language) {
  const escapedQuery = query.replace(/'/g, "\\'").replace(/\n/g, '\\n');
  
  switch (language) {
    case 'python':
      return generatePythonCode(escapedQuery);
    case 'nodejs':
      return generateNodeJSCode(escapedQuery);
    case 'php':
      return generatePHPCode(escapedQuery);
    case 'java':
      return generateJavaCode(escapedQuery);
    case 'csharp':
      return generateCSharpCode(escapedQuery);
    default:
      return generatePythonCode(escapedQuery);
  }
}

function generatePythonCode(query) {
  return `import sqlite3

# Connect to database
conn = sqlite3.connect('database.db')
cursor = conn.cursor()

# Execute query
query = '''${query}'''
cursor.execute(query)

# Fetch results
results = cursor.fetchall()

# Print results
for row in results:
    print(row)

# Close connection
conn.close()`;
}

function generateNodeJSCode(query) {
  return `const sqlite3 = require('sqlite3').verbose();

// Connect to database
const db = new sqlite3.Database('database.db');

// Execute query
const query = \`${query}\`;

db.all(query, [], (err, rows) => {
  if (err) {
    console.error(err.message);
    return;
  }
  
  // Print results
  console.log(rows);
});

// Close database
db.close();`;
}

function generatePHPCode(query) {
  return `<?php
// Connect to database
$db = new PDO('sqlite:database.db');

// Execute query
$query = "${query}";
$stmt = $db->query($query);

// Fetch results
$results = $stmt->fetchAll(PDO::FETCH_ASSOC);

// Print results
foreach ($results as $row) {
    print_r($row);
}

// Close connection
$db = null;
?>`;
}

function generateJavaCode(query) {
  return `import java.sql.*;

public class DatabaseQuery {
    public static void main(String[] args) {
        String url = "jdbc:sqlite:database.db";
        String query = "${query}";
        
        try (Connection conn = DriverManager.getConnection(url);
             Statement stmt = conn.createStatement();
             ResultSet rs = stmt.executeQuery(query)) {
            
            // Get column count
            ResultSetMetaData metaData = rs.getMetaData();
            int columnCount = metaData.getColumnCount();
            
            // Print results
            while (rs.next()) {
                for (int i = 1; i <= columnCount; i++) {
                    System.out.print(rs.getString(i) + " ");
                }
                System.out.println();
            }
            
        } catch (SQLException e) {
            System.err.println(e.getMessage());
        }
    }
}`;
}

function generateCSharpCode(query) {
  return `using System;
using System.Data.SQLite;

class Program
{
    static void Main()
    {
        string connectionString = "Data Source=database.db";
        string query = @"${query}";
        
        using (var connection = new SQLiteConnection(connectionString))
        {
            connection.Open();
            
            using (var command = new SQLiteCommand(query, connection))
            using (var reader = command.ExecuteReader())
            {
                // Print results
                while (reader.Read())
                {
                    for (int i = 0; i < reader.FieldCount; i++)
                    {
                        Console.Write(reader[i] + " ");
                    }
                    Console.WriteLine();
                }
            }
        }
    }
}`;
}

// Download a file
export function downloadFile(content, filename, type = 'text/plain') {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
