import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useState } from 'react';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

const DataVisualization = ({ result }) => {
  const [chartType, setChartType] = useState('bar');

  if (!result || !result.rows || result.rows.length === 0) {
    return (
      <div className="p-4 text-center text-gray-500 dark:text-gray-400">
        <p className="text-sm">No data to visualize</p>
      </div>
    );
  }

  const { columns, rows } = result;

  // Find numeric columns
  const numericColumns = columns.filter(col => {
    return rows.some(row => typeof row[col] === 'number');
  });

  // Find categorical columns (strings)
  const categoricalColumns = columns.filter(col => {
    return rows.some(row => typeof row[col] === 'string');
  });

  if (numericColumns.length === 0) {
    return (
      <div className="p-4 text-center text-gray-500 dark:text-gray-400">
        <p className="text-sm">No numeric data to visualize</p>
        <p className="text-xs mt-1">Charts require at least one numeric column</p>
      </div>
    );
  }

  const xAxisColumn = categoricalColumns[0] || columns[0];
  const yAxisColumn = numericColumns[0];

  return (
    <div className="p-4">
      {/* Chart Type Selector */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">Chart Type:</span>
        <div className="flex gap-1">
          {['bar', 'line', 'pie'].map(type => (
            <button
              key={type}
              onClick={() => setChartType(type)}
              className={`
                px-3 py-1 text-xs font-medium rounded transition-colors capitalize
                ${chartType === type
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }
              `}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded border border-gray-200 dark:border-gray-700">
        <ResponsiveContainer width="100%" height={400}>
          {chartType === 'bar' ? (
            <BarChart data={rows}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey={xAxisColumn} stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1f2937',
                  border: '1px solid #374151',
                  borderRadius: '0.375rem',
                  color: '#f3f4f6'
                }}
              />
              <Legend />
              {numericColumns.map((col, index) => (
                <Bar key={col} dataKey={col} fill={COLORS[index % COLORS.length]} />
              ))}
            </BarChart>
          ) : chartType === 'line' ? (
            <LineChart data={rows}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey={xAxisColumn} stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1f2937',
                  border: '1px solid #374151',
                  borderRadius: '0.375rem',
                  color: '#f3f4f6'
                }}
              />
              <Legend />
              {numericColumns.map((col, index) => (
                <Line key={col} type="monotone" dataKey={col} stroke={COLORS[index % COLORS.length]} />
              ))}
            </LineChart>
          ) : (
            <PieChart>
              <Pie
                data={rows}
                dataKey={yAxisColumn}
                nameKey={xAxisColumn}
                cx="50%"
                cy="50%"
                outerRadius={120}
                label
              >
                {rows.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1f2937',
                  border: '1px solid #374151',
                  borderRadius: '0.375rem',
                  color: '#f3f4f6'
                }}
              />
              <Legend />
            </PieChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Data Summary */}
      <div className="mt-4 grid grid-cols-3 gap-4">
        <div className="panel p-3">
          <div className="text-xs text-gray-500 dark:text-gray-400">Total Rows</div>
          <div className="text-xl font-semibold text-gray-900 dark:text-gray-100">{rows.length}</div>
        </div>
        <div className="panel p-3">
          <div className="text-xs text-gray-500 dark:text-gray-400">Columns</div>
          <div className="text-xl font-semibold text-gray-900 dark:text-gray-100">{columns.length}</div>
        </div>
        <div className="panel p-3">
          <div className="text-xs text-gray-500 dark:text-gray-400">Numeric Columns</div>
          <div className="text-xl font-semibold text-gray-900 dark:text-gray-100">{numericColumns.length}</div>
        </div>
      </div>
    </div>
  );
};

export default DataVisualization;
