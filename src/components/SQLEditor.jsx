import { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Play, Save, Copy, FileText, Lightbulb, History } from 'lucide-react';

const SQLEditor = ({ value, onChange, onExecute, onSaveQuery, theme = 'light', sampleQueries, onLoadQuery }) => {
  const [showSamples, setShowSamples] = useState(false);

  const handleEditorChange = (newValue) => {
    if (onChange) {
      onChange(newValue);
    }
  };

  const handleExecute = () => {
    if (onExecute && value.trim()) {
      onExecute();
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
  };

  const handleLoadSample = (query) => {
    if (onLoadQuery) {
      onLoadQuery(query.query);
    }
    setShowSamples(false);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="flex items-center justify-between p-2 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
        <div className="flex items-center gap-2">
          <button
            onClick={handleExecute}
            className="btn btn-success btn-sm flex items-center gap-1.5"
            title="Execute Query (Ctrl+Enter)"
            disabled={!value.trim()}
          >
            <Play className="w-4 h-4" />
            Run
          </button>
          
          <button
            onClick={() => setShowSamples(!showSamples)}
            className="btn btn-secondary btn-sm flex items-center gap-1.5"
            title="Sample Queries"
          >
            <Lightbulb className="w-4 h-4" />
            Samples
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors"
            title="Copy to clipboard"
          >
            <Copy className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          </button>
        </div>
      </div>

      {/* Sample Queries Dropdown */}
      {showSamples && sampleQueries && sampleQueries.length > 0 && (
        <div className="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 max-h-64 overflow-y-auto custom-scrollbar">
          <div className="p-2">
            <div className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2 px-2">
              Sample Queries
            </div>
            {sampleQueries.map((query, index) => (
              <button
                key={index}
                onClick={() => handleLoadSample(query)}
                className="w-full text-left p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors mb-1"
              >
                <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {query.name}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  {query.description}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Editor */}
      <div className="flex-1 min-h-0">
        <Editor
          height="100%"
          defaultLanguage="sql"
          value={value}
          onChange={handleEditorChange}
          theme={theme === 'dark' ? 'vs-dark' : 'light'}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'on',
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 2,
            wordWrap: 'on'
          }}
        />
      </div>
    </div>
  );
};

export default SQLEditor;
