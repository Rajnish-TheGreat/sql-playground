import { useState, useEffect } from 'react';
import { Database, Moon, Sun, Code, Download, BookOpen } from 'lucide-react';
import SchemaExplorer from './components/SchemaExplorer';
import SQLEditor from './components/SQLEditor';
import ResultsViewer from './components/ResultsViewer';
import { initDatabase, loadSampleDatabase, getTables, executeQuery, exportAsSQL } from './utils/database';
import { getSampleQueries } from './utils/sampleQueries';
import { generateCode, downloadFile } from './utils/exportUtils';

function App() {
  const [theme, setTheme] = useState('light');
  const [tables, setTables] = useState([]);
  const [query, setQuery] = useState('-- Select a sample query or write your own SQL\n');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [currentDatabase, setCurrentDatabase] = useState('employees');
  const [showCodeGen, setShowCodeGen] = useState(false);
  const [codeLanguage, setCodeLanguage] = useState('python');

  useEffect(() => {
    // Initialize database on mount
    const init = async () => {
      await initDatabase();
      const loadedTables = await loadSampleDatabase('employees');
      setTables(loadedTables);
      setQuery(getSampleQueries('employees')[0].query);
    };
    init();

    // Apply theme
    const savedTheme = localStorage.getItem('sql-playground-theme') || 'light';
    setTheme(savedTheme);
    applyTheme(savedTheme);
  }, []);

  const applyTheme = (newTheme) => {
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('sql-playground-theme', newTheme);
    applyTheme(newTheme);
  };

  const handleExecuteQuery = () => {
    setLoading(true);
    setTimeout(() => {
      const queryResult = executeQuery(query);
      setResult(queryResult);
      setLoading(false);
    }, 100);
  };

  const handleLoadDatabase = async (dbType) => {
    setCurrentDatabase(dbType);
    const loadedTables = await loadSampleDatabase(dbType);
    setTables(loadedTables);
    setResult(null);
    
    // Load first sample query for the database
    const samples = getSampleQueries(dbType);
    if (samples.length > 0) {
      setQuery(samples[0].query);
    }
  };

  const handleTableSelect = (table) => {
    // Could auto-generate a query here if desired
  };

  const handleLoadQuery = (newQuery) => {
    setQuery(newQuery);
  };

  const handleExportSQL = () => {
    const sql = exportAsSQL();
    downloadFile(sql, `${currentDatabase}-export.sql`, 'text/plain');
  };

  const handleGenerateCode = () => {
    const code = generateCode(query, codeLanguage);
    downloadFile(code, `query.${getFileExtension(codeLanguage)}`, 'text/plain');
  };

  const getFileExtension = (lang) => {
    const extensions = {
      python: 'py',
      nodejs: 'js',
      php: 'php',
      java: 'java',
      csharp: 'cs'
    };
    return extensions[lang] || 'txt';
  };

  const sampleQueries = getSampleQueries(currentDatabase === 'employees' ? 'employees' : currentDatabase === 'ecommerce' ? 'ecommerce' : 'learning');

  return (
    <div className="h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary-600 rounded flex items-center justify-center">
            <Database className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">SQL Playground</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">Interactive SQL Learning & Testing Tool</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Database Selector */}
          <select
            value={currentDatabase}
            onChange={(e) => handleLoadDatabase(e.target.value)}
            className="input text-sm px-3 py-1.5"
          >
            <option value="employees">👥 Employees DB</option>
            <option value="ecommerce">🛒 E-commerce DB</option>
          </select>

          <button
            onClick={handleExportSQL}
            className="btn btn-secondary btn-sm flex items-center gap-1.5"
            title="Export Database as SQL"
          >
            <Download className="w-4 h-4" />
            Export DB
          </button>

          <button
            onClick={() => setShowCodeGen(!showCodeGen)}
            className="btn btn-secondary btn-sm flex items-center gap-1.5"
            title="Generate Code"
          >
            <Code className="w-4 h-4" />
            Code
          </button>

          <button
            onClick={toggleTheme}
            className="btn btn-secondary btn-sm"
            title="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Schema Explorer */}
        <div className="w-64 panel border-r overflow-hidden flex flex-col">
          <SchemaExplorer
            tables={tables}
            onSelectTable={handleTableSelect}
            onQueryClick={handleLoadQuery}
          />
        </div>

        {/* Center: SQL Editor */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 panel">
            <SQLEditor
              value={query}
              onChange={setQuery}
              onExecute={handleExecuteQuery}
              theme={theme}
              sampleQueries={sampleQueries}
              onLoadQuery={handleLoadQuery}
            />
          </div>
        </div>

        {/* Right: Results */}
        <div className="w-1/2 panel border-l overflow-hidden flex flex-col">
          <ResultsViewer
            result={result}
            loading={loading}
            query={query}
          />
        </div>
      </div>

      {/* Code Generator Modal */}
      {showCodeGen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Generate Code</h2>
              <button
                onClick={() => setShowCodeGen(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                ×
              </button>
            </div>
            
            <div className="p-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Select Language
              </label>
              <select
                value={codeLanguage}
                onChange={(e) => setCodeLanguage(e.target.value)}
                className="input mb-4"
              >
                <option value="python">Python (SQLite3)</option>
                <option value="nodejs">Node.js (SQLite3)</option>
                <option value="php">PHP (PDO)</option>
                <option value="java">Java (JDBC)</option>
                <option value="csharp">C# (SQLite)</option>
              </select>

              <div className="bg-gray-900 text-gray-100 p-4 rounded font-mono text-sm overflow-x-auto max-h-96">
                <pre>{generateCode(query, codeLanguage)}</pre>
              </div>
            </div>

            <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex justify-end gap-2">
              <button
                onClick={() => setShowCodeGen(false)}
                className="btn btn-secondary"
              >
                Close
              </button>
              <button
                onClick={handleGenerateCode}
                className="btn btn-primary flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Code
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-4 py-2 text-xs text-gray-600 dark:text-gray-400 flex items-center justify-between">
        <div>
          <span className="font-semibold">Database:</span> {currentDatabase} | 
          <span className="font-semibold ml-2">Tables:</span> {tables.length}
        </div>
        <div>
          Press <kbd className="px-1.5 py-0.5 bg-gray-200 dark:bg-gray-700 rounded font-mono text-xs">Ctrl+Enter</kbd> to run query
        </div>
      </footer>
    </div>
  );
}

export default App;
