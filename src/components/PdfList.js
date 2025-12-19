import { downloadPdf } from '../services/apiService';
import { toast } from 'react-toastify';
const PdfList = ({ data, onDownload }) => {
    if (!data || !data.pdf_generated || !data.generated_pdfs) {
        return (
            <div className="pdf-list-placeholder">
                <h3>Generated PDFs</h3>
                <p>No PDFs generated yet. Submit the form to generate PDFs.</p>
            </div>
        );
    }
    
    const handlePdfClick = async (pdf) => {
        try {
            const response = await downloadPdf(pdf, onDownload);

            if (response.success) {
                toast.success(`PDF ${pdf.pdf_file} downloaded successfully!`);
            } else {
                throw new Error('Failed to generate quote PDF data');
            }
        } catch (err) {
            console.error('Form submission error:', err);
        } finally {
            console.log('Form submission successfully');
            
        }
    };

    return (
        <div className="pdf-list">
            <h3>Generated PDFs</h3>
            <div className="pdf-items">
                {data.generated_pdfs.map((pdf, index) => (
                    <div key={index} className="pdf-item">
                        <div className="pdf-info">
                            <h4>Quote #{pdf.quote_number}</h4>
                            <p className="pdf-filename">{pdf.pdf_file}</p>
                            {/* <p className="pdf-path">{pdf.pdf_path}</p> */}
                        </div>
                        <div className="pdf-actions">
                            <button
                                className="btn btn-primary btn-sm"
                                onClick={() => handlePdfClick(pdf)}
                            >
                                Download PDF
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PdfList;
