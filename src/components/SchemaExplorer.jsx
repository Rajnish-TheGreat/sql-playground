import { useState, useEffect } from 'react';
import { Database, Table2, ChevronRight, ChevronDown, Key, FileText } from 'lucide-react';

const SchemaExplorer = ({ tables, onSelectTable, onQueryClick }) => {
  const [expandedTables, setExpandedTables] = useState(new Set());
  const [selectedTable, setSelectedTable] = useState(null);

  const toggleTable = (tableName) => {
    const newExpanded = new Set(expandedTables);
    if (newExpanded.has(tableName)) {
      newExpanded.delete(tableName);
    } else {
      newExpanded.add(tableName);
    }
    setExpandedTables(newExpanded);
  };

  const handleTableClick = (table) => {
    setSelectedTable(table.name);
    toggleTable(table.name);
    if (onSelectTable) {
      onSelectTable(table);
    }
  };

  const handleViewData = (tableName, e) => {
    e.stopPropagation();
    if (onQueryClick) {
      onQueryClick(`SELECT * FROM ${tableName} LIMIT 100;`);
    }
  };

  if (!tables || tables.length === 0) {
    return (
      <div className="p-4 text-center text-gray-500 dark:text-gray-400">
        <Database className="w-12 h-12 mx-auto mb-3 text-gray-400 dark:text-gray-600" />
        <p className="text-sm">No tables found</p>
        <p className="text-xs mt-1">Load a sample database to get started</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-3 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-gray-100">
          <Database className="w-4 h-4" />
          <span>Schema Explorer</span>
        </div>
        <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          {tables.length} table{tables.length !== 1 ? 's' : ''}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {tables.map(table => (
          <div key={table.name} className="border-b border-gray-200 dark:border-gray-700 last:border-b-0">
            <div
              className={`
                flex items-center justify-between p-3 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors
                ${selectedTable === table.name ? 'bg-primary-50 dark:bg-primary-900/20' : ''}
              `}
              onClick={() => handleTableClick(table)}
            >
              <div className="flex items-center gap-2 flex-1 min-w-0">
                {expandedTables.has(table.name) ? (
                  <ChevronDown className="w-4 h-4 text-gray-500 flex-shrink-0" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-gray-500 flex-shrink-0" />
                )}
                <Table2 className="w-4 h-4 text-primary-600 dark:text-primary-400 flex-shrink-0" />
                <span className="font-mono text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                  {table.name}
                </span>
              </div>
              
              <button
                onClick={(e) => handleViewData(table.name, e)}
                className="text-xs text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 px-2 py-1 rounded hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors"
                title="View data"
              >
                View
              </button>
            </div>

            {expandedTables.has(table.name) && (
              <TableDetails tableName={table.name} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const TableDetails = ({ tableName }) => {
  const [info, setInfo] = useState({ columns: [], rowCount: 0 });

  useEffect(() => {
    // Import dynamically to avoid circular dependency
    import('../utils/database.js').then(({ getTableInfo }) => {
      const tableInfo = getTableInfo(tableName);
      setInfo(tableInfo);
    });
  }, [tableName]);

  return (
    <div className="bg-gray-50 dark:bg-gray-800/50 px-3 py-2">
      <div className="text-xs text-gray-600 dark:text-gray-400 mb-2">
        <div className="flex items-center gap-2">
          <FileText className="w-3 h-3" />
          <span>{info.rowCount} row{info.rowCount !== 1 ? 's' : ''}</span>
        </div>
      </div>
      
      {info.columns.length > 0 && (
        <div className="space-y-1">
          {info.columns.map(col => (
            <div
              key={col.name}
              className="flex items-center gap-2 text-xs py-1 px-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700/50"
            >
              {col.primaryKey && (
                <Key className="w-3 h-3 text-yellow-600 dark:text-yellow-400 flex-shrink-0" title="Primary Key" />
              )}
              <span className="font-mono text-gray-900 dark:text-gray-100 flex-shrink-0">
                {col.name}
              </span>
              <span className="text-gray-500 dark:text-gray-400 text-xs">
                {col.type}
              </span>
              {col.notNull && (
                <span className="text-xs text-orange-600 dark:text-orange-400">
                  NOT NULL
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SchemaExplorer;
