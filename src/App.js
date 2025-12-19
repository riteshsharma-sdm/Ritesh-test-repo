import React, { useState } from 'react';
import './App.css';
import UserForm from './components/UserForm';
import PdfList from './components/PdfList';
import DataTable from './components/DataTable';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { generateQuotePdf } from './services/apiService';

function App() {
  const [apiData, setApiData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [downloadMessage, setDownloadMessage] = useState('');

  const handleFormSubmit = async (formData) => {
    try {
      setIsLoading(true);
      setError(null);
      setDownloadMessage('');

      const response = await generateQuotePdf(formData.description);
      
      if (response.success) {
        setApiData(response.data);
      } else {
        throw new Error('Failed to generate quote PDF data');
      }
    } catch (err) {
      setError(err);
      console.error('Form submission error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = (fileName) => {
    setDownloadMessage(`PDF "${fileName}" downloaded successfully!`);
    setTimeout(() => setDownloadMessage(''), 3000);
  };

  const handleRetry = () => {
    setError(null);
  };

  const handleDismissError = () => {
    setError(null);
  };

  const handleReset = () => {
    setApiData(null);
    setError(null);
    setDownloadMessage('');
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Quote PDF Generator</h1>
        <p>Generate professional PDF quotes from equipment descriptions</p>
      </header>

      <main className="App-main">
        {downloadMessage && (
          <div className="success-message">
            {downloadMessage}
          </div>
        )}

        {error && (
          <ErrorMessage 
            error={error}
            onRetry={handleRetry}
            onDismiss={handleDismissError}
          />
        )}

        <div className="container">
          {/* Section 1: Input Form */}
          <div className="section">
            <div className="form-section">
              <UserForm 
                onSubmit={handleFormSubmit} 
                isLoading={isLoading}
              />
            </div>
          </div>

          {/* Section 2: PDF List */}
          <div className="section">
            <div className="pdf-list-section">
              {isLoading ? (
                <LoadingSpinner 
                  size="large" 
                  message="Generating PDFs..." 
                />
              ) : (
                <PdfList 
                  data={apiData} 
                  onDownload={handleDownload}
                />
              )}
            </div>
          </div>

          {/* Section 3: Data Table */}
          <div className="section">
            <div className="data-table-section">
              <DataTable data={apiData} />
            </div>
          </div>
        </div>

        {apiData && (
          <div className="actions-section">
            <button 
              className="btn btn-outline-primary"
              onClick={handleReset}
            >
              Generate New Quote
            </button>
          </div>
        )}
      </main>

      <footer className="App-footer">
        <p>&copy; 2025 Quote PDF Generator.</p>
      </footer>
    </div>
  );
}

export default App;
