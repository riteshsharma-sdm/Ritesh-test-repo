const DataTable = ({ data }) => {
  if (!data || !data.results || data.results.length === 0) {
    return (
      <div className="data-table-placeholder">
        <h3>Quote Data Summary</h3>
        <p>No data available. Submit the form to see quote data.</p>
      </div>
    );
  }

  const exportToExcel = () => {
    // Create CSV content matching the table display exactly
    const headers = [
      'Quote Number',
      'Description',
      'Final Unit Price Total',
      'Summary Unit Price',
      'BOM/BOO Total',
      'Accuracy Score'
    ];

    const csvContent = [
      headers.join(','),
      ...data.results.map(quote => {
        // Handle quote numbers - join with comma if multiple
        const quoteNumbers = quote.quote_numbers ? quote.quote_numbers.join(', ') : 'N/A';
        
        // Handle description - include full text and escape for CSV
        const description = quote.description ? 
          `"${quote.description.replace(/"/g, '""').replace(/\n/g, '\\n').replace(/\r/g, '\\r')}"` : 
          '"N/A"';
        
        // Handle final unit price total
        const finalUnitPrice = quote.final_unit_price_total ? quote.final_unit_price_total.toFixed(2) : '0.00';
        
        // Handle summary unit price
        const summaryUnitPrice = quote.summary_unit_price ? quote.summary_unit_price.toFixed(2) : '0.00';
        
        // Handle BOM/BOO total
        const bomBooTotal = quote.bom_boo_total ? quote.bom_boo_total.toFixed(2) : '0.00';
        
        // Handle accuracy score
        const accuracyScore = quote.accuracy_score ? quote.accuracy_score.toFixed(2) : '0.00';

        return [
          `"${quoteNumbers}"`,
          description,
          finalUnitPrice,
          summaryUnitPrice,
          bomBooTotal,
          accuracyScore
        ].join(',');
      })
    ].join('\n');

    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `quote_data_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="data-table">
      <div className="data-table-header">
        <h3>Quote Data Summary</h3>
        <button className="btn btn-secondary btn-sm" onClick={exportToExcel}>
          Export to Excel
        </button>
      </div>
      
      <div className="table-container">
        <table className="excel-table">
          <thead>
            <tr>
              <th>Quote Number</th>
              <th>Description</th>
              <th>Final Unit Price Total</th>
              <th>Summary Unit Price</th>
              <th>BOM/BOO Total</th>
              <th>Accuracy Score</th>
            </tr>
          </thead>
          <tbody>
            {data.results.map((quote, index) => (
              <tr key={index}>
                <td>
                  {quote.quote_numbers ? quote.quote_numbers.join(', ') : 'N/A'}
                </td>
                <td className="description-cell">
                  <div className="description-text">
                    {quote.description ? 
                      quote.description.substring(0, 100) + 
                      (quote.description.length > 100 ? '...' : '') 
                      : 'N/A'
                    }
                  </div>
                </td>
                <td className="number-cell">
                  ${quote.final_unit_price_total ? 
                    quote.final_unit_price_total.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    }) : '0.00'
                  }
                </td>
                <td className="number-cell">
                  ${quote.summary_unit_price ? 
                    quote.summary_unit_price.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    }) : '0.00'
                  }
                </td>
                <td className="number-cell">
                  ${quote.bom_boo_total ? 
                    quote.bom_boo_total.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    }) : '0.00'
                  }
                </td>
                <td className="number-cell">
                  {quote.accuracy_score ? 
                    quote.accuracy_score.toFixed(2) : '0.00'
                  }
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* {data.results.length > 0 && (
        <div className="table-summary">
          <div className="summary-item">
            <strong>Total Quotes:</strong> {data.results.length}
          </div>
          <div className="summary-item">
            <strong>Total Value:</strong> ${data.results
              .reduce((sum, quote) => sum + (quote.final_unit_price_total || 0), 0)
              .toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
              })
            }
          </div>
          <div className="summary-item">
            <strong>Average Accuracy Score:</strong> {(data.results
              .reduce((sum, quote) => sum + (quote.accuracy_score || 0), 0) / data.results.length
            ).toFixed(2)}
          </div>
        </div>
      )} */}
    </div>
  );
};

export default DataTable;
