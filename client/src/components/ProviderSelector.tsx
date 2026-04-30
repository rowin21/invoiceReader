import React from 'react';

type Provider = 'gemini' | 'claude' | 'openai' | 'all';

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
        <button 
          className={`toggle-btn ${selectedProvider === 'openai' ? 'active' : ''}`}
          onClick={() => onSelect('openai')}
        >
          <span className="icon">🤖</span>
          OpenAI
        </button>
        <button 
          className={`toggle-btn ${selectedProvider === 'all' ? 'active' : ''}`}
          onClick={() => onSelect('all')}
        >
          <span className="icon">🚀</span>
          All
        </button>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .provider-selector {
          margin-bottom: 2rem;
          padding: 1.5rem;
          background: rgba(255, 255, 255, 0.4);
          backdrop-filter: blur(10px);
          border-radius: 16px;
        }
        .toggle-group {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0.75rem;
        }
        .toggle-btn {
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
          transition: background 0.2s;
        }
        .toggle-btn:hover {
          background: #f1f5f9;
        }
        .toggle-btn.active {
          background: #2563eb;
          color: white;
          border-color: #2563eb;
        }
        .toggle-btn .icon {
          font-size: 1.1rem;
        }
      `}} />
    </div>
  );
};

export default ProviderSelector;
