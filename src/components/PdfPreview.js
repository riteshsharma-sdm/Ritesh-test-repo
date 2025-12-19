import React, { useState } from 'react';
import { BlobProvider, pdf } from '@react-pdf/renderer';
import PDFDocument from './PDFDocument';

const PdfPreview = ({ data, onDownload }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleDownload = async (blob) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const fileName = `document_${data?.metadata?.reference || Date.now()}.pdf`;
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      if (onDownload) {
        onDownload(fileName);
      }
    } catch (err) {
      setError('Failed to download PDF');
      console.error('Download error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGeneratePdf = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const blob = await pdf(<PDFDocument data={data} />).toBlob();
      return blob;
    } catch (err) {
      setError('Failed to generate PDF');
      console.error('PDF generation error:', err);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  if (!data) {
    return (
      <div className="pdf-preview-placeholder">
        <p>Submit the form to generate and preview the PDF</p>
      </div>
    );
  }

  return (
    <div className="pdf-preview">
      <div className="pdf-preview-header">
        <h3>PDF Preview</h3>
        <div className="pdf-preview-actions">
          <BlobProvider document={<PDFDocument data={data} />}>
            {({ blob, loading, error: blobError }) => {
              if (loading || isLoading) {
                return <button className="btn btn-secondary" disabled>Generating...</button>;
              }
              
              if (blobError || error) {
                return (
                  <button className="btn btn-danger" disabled>
                    Error generating PDF
                  </button>
                );
              }

              return (
                <button 
                  className="btn btn-primary"
                  onClick={() => handleDownload(blob)}
                  disabled={!blob}
                >
                  Download PDF
                </button>
              );
            }}
          </BlobProvider>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      <div className="pdf-preview-content">
        <BlobProvider document={<PDFDocument data={data} />}>
          {({ blob, loading, error: blobError }) => {
            if (loading) {
              return (
                <div className="pdf-loading">
                  <div className="spinner"></div>
                  <p>Loading PDF preview...</p>
                </div>
              );
            }

            if (blobError) {
              return (
                <div className="pdf-error">
                  <p>Failed to load PDF preview: {blobError.message}</p>
                </div>
              );
            }

            if (blob) {
              return (
                <iframe
                  src={URL.createObjectURL(blob)}
                  className="pdf-iframe"
                  title="PDF Preview"
                  width="100%"
                  height="600px"
                />
              );
            }

            return (
              <div className="pdf-error">
                <p>No PDF data available</p>
              </div>
            );
          }}
        </BlobProvider>
      </div>
    </div>
  );
};

export default PdfPreview;
