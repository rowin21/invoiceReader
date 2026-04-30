import React, { useState } from 'react';
import ReactJson from 'react-json-view';
import { Invoice } from '@shared/invoiceSchema';

interface Props {
  data: Invoice;
  provider: string;
  duration?: number;
}

const JsonViewer: React.FC<Props> = ({ data, provider, duration }) => {
  const [view, setView] = useState<'formatted' | 'raw'>('formatted');

  if (!data) {
    return <div className="card">No data available to display.</div>;
  }

  const formatCurrency = (amount: number | null) => {
    if (amount === null || amount === undefined) return 'N/A';
    const symbol = data.currency || '$';
    return `${symbol}${amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    alert('JSON copied to clipboard!');
  };

  const downloadJson = () => {
    const filename = `invoice_${data.invoice_number || 'unknown'}.json`;
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="json-viewer card">
      <div className="viewer-header">
        <div className="view-toggle">
          <button 
            className={view === 'formatted' ? 'active' : ''} 
            onClick={() => setView('formatted')}
          >
            Formatted
          </button>
          <button 
            className={view === 'raw' ? 'active' : ''} 
            onClick={() => setView('raw')}
          >
            Raw JSON
          </button>
        </div>
        <div className="actions">
          <button onClick={copyToClipboard}>Copy JSON</button>
          <button onClick={downloadJson}>Download JSON</button>
        </div>
      </div>

      <div className="provider-info">
        Extracted by: <span className="provider-name">{provider}</span>
        {duration && (
          <span className="duration-info"> in {duration.toFixed(2)}s</span>
        )}
      </div>

      <div className="viewer-content">
        {view === 'formatted' ? (
          <div className="formatted-view">
            <table className="field-value-table">
              <thead>
                <tr>
                  <th>Field</th>
                  <th>Value</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>invoice_number</td><td>{data.invoice_number || 'N/A'}</td></tr>
                <tr><td>invoice_date</td><td>{data.invoice_date || 'N/A'}</td></tr>
                <tr><td>due_date</td><td>{data.due_date || 'N/A'}</td></tr>
                
                <tr><td>job_number</td><td>{data.job_number || 'N/A'}</td></tr>
                <tr><td>project_name</td><td>{data.project_name || 'N/A'}</td></tr>
                <tr><td>project_address</td><td>{data.project_address || 'N/A'}</td></tr>
                <tr><td>check_number</td><td>{data.check_number || 'N/A'}</td></tr>

                <tr><td>vendor_name</td><td>{data.vendor?.name || 'N/A'}</td></tr>
                <tr><td>vendor_address</td><td>{data.vendor?.address || 'N/A'}</td></tr>
                <tr><td>vendor_email</td><td>{data.vendor?.email || 'N/A'}</td></tr>
                
                <tr><td>customer_name</td><td>{data.customer?.name || 'N/A'}</td></tr>
                <tr><td>customer_address</td><td>{data.customer?.address || 'N/A'}</td></tr>
                <tr><td>customer_email</td><td>{data.customer?.email || 'N/A'}</td></tr>
                <tr><td>customer_phone</td><td>{data.customer?.phone || 'N/A'}</td></tr>
                
                <tr><td>subtotal</td><td>{formatCurrency(data.subtotal)}</td></tr>
                <tr><td>tax_rate</td><td>{data.tax_rate ? (data.tax_rate < 1 ? `${(data.tax_rate * 100).toFixed(1)}%` : `${data.tax_rate}%`) : 'N/A'}</td></tr>
                <tr><td>tax_amount</td><td>{formatCurrency(data.tax_amount)}</td></tr>
                <tr><td>invoice_total</td><td><strong style={{ fontSize: '1.2rem', color: 'var(--primary-color)' }}>{formatCurrency(data.total_amount)}</strong></td></tr>
              </tbody>
            </table>
            
            <div className="line-items" style={{ marginTop: '2.5rem' }}>
              <table>
                <thead>
                  <tr className="col-header">
                    {/* <th>Col1</th>
                    <th>Col2</th>
                    <th>Col3</th>
                    <th>Col4</th>
                    <th>Col5</th> */}
                  </tr>
                  <tr>
                    <th>description</th>
                    <th>quantity</th>
                    <th>unit</th>
                    <th>unit_price</th>
                    <th>amount</th>
                  </tr>
                </thead>
                <tbody>
                  {data.line_items?.map((item, index) => (
                    <tr key={index}>
                      <td>{item.description}</td>
                      <td>{item.quantity}</td>
                      <td>{item.unit || 'EA'}</td>
                      <td>{formatCurrency(item.unit_price)}</td>
                      <td>{formatCurrency(item.total)}</td>
                    </tr>
                  ))}
                  {(!data.line_items || data.line_items.length === 0) && (
                    <tr><td colSpan={5} style={{ textAlign: 'center' }}>No line items found</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="raw-view">
            <ReactJson 
              src={data} 
              theme="monokai" 
              name={null}
              collapsed={false}
              displayDataTypes={false}
              enableClipboard={false}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default JsonViewer;
