import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://172.24.0.225:5112';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const generateQuotePdf = async (description) => {
  try {
    const response = await api.post('/generate-quote-pdf', { description });
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    throw error;
  }
};

export const downloadPdf = async (pdf, onDownload) => {
    try {
      const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://172.24.0.225:5112';
      const response = await fetch(`${API_BASE_URL}/pdfs/${pdf.pdf_file}`);
      
      if (!response.ok) {
        throw new Error('Failed to download PDF');
      }
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = pdf.pdf_file;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      if (onDownload) {
        onDownload(pdf.pdf_file);
      }
    } catch (error) {
      console.error('Error downloading PDF:', error);
      alert('Failed to download PDF. Please try again.');
    }
};

export default {
  generateQuotePdf,
  downloadPdf
};
