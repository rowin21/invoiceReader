import React, { useState } from 'react';
import { Invoice } from '../types/invoice';
import JsonViewer from './JsonViewer';

interface Props {
  results: Record<string, { data: Invoice | null; error: string | null; duration?: number }>;
}

const MultiResultViewer: React.FC<Props> = ({ results }) => {
  const providers = results ? Object.keys(results) : [];
  const [activeProvider, setActiveProvider] = useState<string>(providers[0] || 'gemini');

  // Safety: If activeProvider is somehow not in the current results, reset to first available
  if (results && activeProvider && !results[activeProvider] && providers.length > 0) {
    setActiveProvider(providers[0]);
  }

  const currentResult = results ? results[activeProvider] : null;

  return (
    <div className="multi-result-viewer">
      <div className="comparison-tabs card">
        <h3 style={{ fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#64748b', marginBottom: '1rem' }}>
          Compare Results
        </h3>
        <div className="tabs-group">
          {providers.map((p) => {
            const result = results[p];
            const isProcessing = result && !result.data && !result.error;
            return (
              <button
                key={p}
                className={`tab-btn ${activeProvider === p ? 'active' : ''} ${result?.error ? 'has-error' : ''} ${isProcessing ? 'is-loading' : ''}`}
                onClick={() => setActiveProvider(p)}
              >
                <div className="tab-content">
                  <span className="provider-label">{p.charAt(0).toUpperCase() + p.slice(1)}</span>
                  {result?.duration && (
                    <span className="duration-tag">{result.duration.toFixed(2)}s</span>
                  )}
                  {isProcessing && <span className="loading-spinner"></span>}
                </div>
                {result?.error && <span className="error-dot">!</span>}
              </button>
            );
          })}
        </div>
      </div>

      <div className="active-result" key={activeProvider}>
        {!currentResult || (!currentResult.data && !currentResult.error) ? (
          <div className="card loading-card" style={{ textAlign: 'center', padding: '3rem' }}>
            <div className="spinner-large"></div>
            <p style={{ marginTop: '1rem', color: '#64748b' }}>Waiting for {activeProvider} response...</p>
          </div>
        ) : currentResult.error ? (
          <div className="error-card card" style={{ borderColor: 'var(--error)', borderWidth: '2px', borderStyle: 'solid' }}>
            <h3 style={{ color: 'var(--error)', marginTop: 0 }}>Extraction Failed for {activeProvider}</h3>
            <p>{currentResult.error}</p>
            {currentResult.duration && (
              <div style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#64748b' }}>
                Time taken: {currentResult.duration.toFixed(2)}s
              </div>
            )}
          </div>
        ) : currentResult.data ? (
          <JsonViewer 
            data={currentResult.data} 
            provider={activeProvider} 
            duration={currentResult.duration}
          />
        ) : (
          <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
            No response data available for {activeProvider}.
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .multi-result-viewer {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          width: 100%;
        }
        .comparison-tabs {
          padding: 1.5rem;
          background: rgba(255, 255, 255, 0.4);
          backdrop-filter: blur(10px);
          border-radius: 16px;
        }
        .tabs-group {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.75rem;
        }
        .tab-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.75rem 1rem;
          border: 1px solid #e2e8f0;
          background: white;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          color: #64748b;
          transition: all 0.2s;
          position: relative;
          min-height: 54px;
        }
        .tab-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
        }
        .duration-tag {
          font-size: 0.7rem;
          color: #94a3b8;
          font-weight: 400;
        }
        .tab-btn.active .duration-tag {
          color: rgba(255, 255, 255, 0.8);
        }
        .tab-btn:hover {
          background: #f1f5f9;
        }
        .tab-btn.active {
          background: #2563eb;
          color: white;
          border-color: #2563eb;
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.2);
        }
        .tab-btn.has-error {
          border-color: #fca5a5;
        }
        .tab-btn.has-error.active {
          background: #ef4444;
          border-color: #ef4444;
          box-shadow: 0 4px 12px rgba(239, 68, 68, 0.2);
        }
        .error-dot {
          background: #ef4444;
          color: white;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          font-size: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          position: absolute;
          top: -6px;
          right: -6px;
          border: 2px solid white;
        }
        .tab-btn.active .error-dot {
          background: white;
          color: #ef4444;
        }
        .loading-spinner {
          width: 12px;
          height: 12px;
          border: 2px solid #e2e8f0;
          border-top: 2px solid #2563eb;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        .tab-btn.active .loading-spinner {
          border-top-color: white;
        }
        .spinner-large {
          width: 40px;
          height: 40px;
          border: 4px solid #f1f5f9;
          border-top: 4px solid #2563eb;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto;
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}} />
    </div>
  );
};

export default MultiResultViewer;
