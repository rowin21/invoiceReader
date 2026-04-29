import React from 'react';

type Provider = 'gemini' | 'claude';

interface Props {
  selectedProvider: string;
  onSelect: (provider: Provider) => void;
}

const ProviderSelector: React.FC<Props> = ({ selectedProvider, onSelect }) => {
  return (
    <div className="provider-selector card">
      <h3 style={{ fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#64748b', marginBottom: '1rem' }}>
        Select AI Engine
      </h3>
      <div className="toggle-group">
        <button 
          className={`toggle-btn ${selectedProvider === 'gemini' ? 'active' : ''}`}
          onClick={() => onSelect('gemini')}
        >
          <span className="icon">✨</span>
          Gemini
        </button>
        <button 
          className={`toggle-btn ${selectedProvider === 'claude' ? 'active' : ''}`}
          onClick={() => onSelect('claude')}
        >
          <span className="icon">🔮</span>
          Claude
        </button>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .provider-selector {
          margin-bottom: 2rem;
          padding: 1.5rem;
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(10px);
        }
        .toggle-group {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          background: #f1f5f9;
          padding: 0.5rem;
          border-radius: 12px;
        }
        .toggle-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.75rem 1rem;
          border: none;
          background: transparent;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          color: #64748b;
          transition: all 0.2s ease;
        }
        .toggle-btn:hover {
          color: #1e293b;
        }
        .toggle-btn.active {
          background: white;
          color: var(--primary);
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
        }
        .toggle-btn .icon {
          font-size: 1.1rem;
        }
      `}} />
    </div>
  );
};

export default ProviderSelector;
