import { useState } from 'react';
import { CheckCircle, XCircle, Download, BarChart3, Table2, Code } from 'lucide-react';
import { exportAsJSON, exportAsCSV, exportAsMarkdown, downloadFile } from '../utils/exportUtils';
import DataVisualization from './DataVisualization';

const ResultsViewer = ({ result, loading, query }) => {
  const [activeTab, setActiveTab] = useState('table');
  const [showExportMenu, setShowExportMenu] = useState(false);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 dark:border-primary-800 dark:border-t-primary-400 rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-sm text-gray-600 dark:text-gray-400">Executing query...</p>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500 dark:text-gray-400">
        <div className="text-center">
          <Table2 className="w-12 h-12 mx-auto mb-3 text-gray-400 dark:text-gray-600" />
          <p className="text-sm">No results yet</p>
          <p className="text-xs mt-1">Execute a query to see results</p>
        </div>
      </div>
    );
  }

  const hasData = result.success && result.results && result.results.length > 0 && result.results[0].rows.length > 0;
  const firstResult = hasData ? result.results[0] : null;

  const handleExport = (format) => {
    if (!firstResult) return;

    let content, filename, type;

    switch (format) {
      case 'json':
        content = exportAsJSON(firstResult);
        filename = 'query-results.json';
        type = 'application/json';
        break;
      case 'csv':
        content = exportAsCSV(firstResult);
        filename = 'query-results.csv';
        type = 'text/csv';
        break;
      case 'markdown':
        content = exportAsMarkdown(firstResult);
        filename = 'query-results.md';
        type = 'text/markdown';
        break;
      default:
        return;
    }

    downloadFile(content, filename, type);
    setShowExportMenu(false);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2">
          {result.success ? (
            <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
          ) : (
            <XCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
          )}
          <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
            {result.message}
          </span>
        </div>

        {hasData && (
          <div className="flex items-center gap-2">
            <div className="flex border border-gray-300 dark:border-gray-600 rounded overflow-hidden">
              <button
                onClick={() => setActiveTab('table')}
                className={`
                  px-3 py-1 text-xs font-medium transition-colors
                  ${activeTab === 'table'
                    ? 'bg-primary-600 text-white'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }
                `}
              >
                <Table2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setActiveTab('chart')}
                className={`
                  px-3 py-1 text-xs font-medium transition-colors border-l border-gray-300 dark:border-gray-600
                  ${activeTab === 'chart'
                    ? 'bg-primary-600 text-white'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }
                `}
              >
                <BarChart3 className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="relative">
              <button
                onClick={() => setShowExportMenu(!showExportMenu)}
                className="btn btn-secondary btn-sm flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" />
                Export
              </button>

              {showExportMenu && (
                <div className="absolute right-0 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded shadow-lg z-10 min-w-[120px]">
                  <button
                    onClick={() => handleExport('json')}
                    className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100"
                  >
                    JSON
                  </button>
                  <button
                    onClick={() => handleExport('csv')}
                    className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100"
                  >
                    CSV
                  </button>
                  <button
                    onClick={() => handleExport('markdown')}
                    className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100"
                  >
                    Markdown
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto custom-scrollbar">
        {!result.success ? (
          <div className="p-4">
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded p-3">
              <div className="font-mono text-sm text-red-800 dark:text-red-300">
                {result.error}
              </div>
            </div>
          </div>
        ) : hasData ? (
          activeTab === 'table' ? (
            <ResultsTable result={firstResult} />
          ) : (
            <DataVisualization result={firstResult} />
          )
        ) : (
          <div className="p-4 text-center text-gray-500 dark:text-gray-400">
            <p className="text-sm">Query executed successfully with no results</p>
          </div>
        )}
      </div>
    </div>
  );
};

const ResultsTable = ({ result }) => {
  return (
    <div className="p-4">
      <div className="overflow-x-auto">
        <table className="sql-table">
          <thead>
            <tr>
              {result.columns.map((col, index) => (
                <th key={index}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {result.rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {result.columns.map((col, colIndex) => (
                  <td key={colIndex}>
                    {row[col] === null ? (
                      <span className="text-gray-400 dark:text-gray-600 italic">NULL</span>
                    ) : (
                      String(row[col])
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ResultsViewer;
