import { 
  Document, 
  Page, 
  Text, 
  View, 
  StyleSheet,
  Font
} from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#FFFFFF',
    padding: 40,
    fontSize: 12,
    lineHeight: 1.5,
  },
  header: {
    marginBottom: 30,
    borderBottom: '2pt solid #2563eb',
    paddingBottom: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#1e293b',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 5,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#1e293b',
    borderBottom: '1pt solid #e2e8f0',
    paddingBottom: 5,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  label: {
    width: '30%',
    fontWeight: 'bold',
    color: '#475569',
  },
  value: {
    width: '70%',
    color: '#1e293b',
  },
  content: {
    marginBottom: 15,
    lineHeight: 1.6,
  },
  footer: {
    position: 'absolute',
    bottom: 40,
    left: 40,
    right: 40,
    fontSize: 10,
    color: '#94a3b8',
    borderTop: '1pt solid #e2e8f0',
    paddingTop: 10,
    textAlign: 'center',
  },
  quoteInfo: {
    backgroundColor: '#f8fafc',
    padding: 10,
    borderRadius: 4,
    marginBottom: 15,
  },
  table: {
    display: 'table',
    width: 'auto',
    marginBottom: 15,
  },
  tableRow: {
    flexDirection: 'row',
    borderBottom: '1pt solid #e2e8f0',
  },
  tableCol: {
    width: '20%',
    padding: 5,
    fontSize: 10,
  },
  tableColHeader: {
    backgroundColor: '#f1f5f9',
    fontWeight: 'bold',
  },
  tableCell: {
    fontSize: 10,
  },
  bomSection: {
    marginTop: 20,
  },
  bomItem: {
    marginBottom: 8,
    padding: 8,
    backgroundColor: '#fafbfc',
    borderRadius: 4,
  },
  bomHeader: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  bomDetails: {
    fontSize: 10,
    color: '#64748b',
  }
});

const PDFDocument = ({ data }) => {
  if (!data || !data.results || data.results.length === 0) {
    return (
      <Document>
        <Page size="A4" style={styles.page}>
          <Text style={styles.title}>No Quote Data Available</Text>
        </Page>
      </Document>
    );
  }

  const quote = data.results[0];

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.title}>Quote PDF</Text>
          <Text style={styles.subtitle}>
            Generated on {new Date().toLocaleDateString()}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quote Information</Text>
          <View style={styles.quoteInfo}>
            <View style={styles.row}>
              <Text style={styles.label}>Quote Numbers:</Text>
              <Text style={styles.value}>
                {quote.quote_numbers ? quote.quote_numbers.join(', ') : 'N/A'}
              </Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Final Unit Price:</Text>
              <Text style={styles.value}>
                ${quote.final_unit_price_total ? quote.final_unit_price_total.toLocaleString() : 'N/A'}
              </Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>BOM/BOO Total:</Text>
              <Text style={styles.value}>
                ${quote.bom_boo_total ? quote.bom_boo_total.toLocaleString() : 'N/A'}
              </Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Accuracy Score:</Text>
              <Text style={styles.value}>
                {quote.accuracy_score ? quote.accuracy_score.toFixed(2) : 'N/A'}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.content}>
            {quote.description || 'No description available.'}
          </Text>
        </View>

        {quote.summary_data && quote.summary_data.rows && quote.summary_data.rows.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Summary Data</Text>
            <View style={styles.table}>
              <View style={[styles.tableRow, styles.tableColHeader]}>
                <Text style={styles.tableCol}>Quote</Text>
                <Text style={styles.tableCol}>Line</Text>
                <Text style={styles.tableCol}>Unit Price</Text>
                <Text style={styles.tableCol}>Total Cost</Text>
                <Text style={styles.tableCol}>Margin</Text>
              </View>
              {quote.summary_data.rows.map((row, index) => (
                <View key={index} style={styles.tableRow}>
                  <Text style={styles.tableCol}>{row.Quote}</Text>
                  <Text style={styles.tableCol}>{row.Line}</Text>
                  <Text style={styles.tableCol}>
                    ${row['Unit Price'] ? row['Unit Price'].toLocaleString() : 'N/A'}
                  </Text>
                  <Text style={styles.tableCol}>
                    ${row.TotalCost ? row.TotalCost.toLocaleString() : 'N/A'}
                  </Text>
                  <Text style={styles.tableCol}>
                    ${row.Margin ? row.Margin.toLocaleString() : 'N/A'}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {quote.bom_data && quote.bom_data.rows && quote.bom_data.rows.length > 0 && (
          <View style={[styles.section, styles.bomSection]}>
            <Text style={styles.sectionTitle}>
              Bill of Materials ({quote.bom_data.count} items)
            </Text>
            {quote.bom_data.rows.slice(0, 5).map((item, index) => (
              <View key={index} style={styles.bomItem}>
                <Text style={styles.bomHeader}>
                  {item.MtlPartNum} - Qty: {item.QtyReq_BoMUoM} {item.BoMUM}
                </Text>
                <Text style={styles.bomDetails}>
                  {item.Part_Desc_2}
                </Text>
                <Text style={styles.bomDetails}>
                  Cost: ${item.MtlCostReq ? item.MtlCostReq.toLocaleString() : 'N/A'}
                </Text>
              </View>
            ))}
            {quote.bom_data.count > 5 && (
              <Text style={styles.content}>
                ... and {quote.bom_data.count - 5} more items
              </Text>
            )}
          </View>
        )}

        <View style={styles.footer}>
          <Text>
            This document was automatically generated from quote data.
          </Text>
        </View>
      </Page>
    </Document>
  );
};

export default PDFDocument;
