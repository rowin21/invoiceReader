import { useState } from 'react';
import FileTypeSelector, { FileType } from './components/FileTypeSelector';
import FileUploader from './components/FileUploader';
import ProviderSelector from './components/ProviderSelector';
import StatusBadge, { Status } from './components/StatusBadge';
import JsonViewer from './components/JsonViewer';
import { uploadInvoice } from './services/api';
import { Invoice } from './types/invoice';
import './index.css';

function App() {
  const [fileType, setFileType] = useState<FileType>('pdf');
  const [selectedProvider, setSelectedProvider] = useState<string>('gemini');
  const [file, setFile] = useState<File | null>(null);
  const [data, setData] = useState<Invoice | null>(null);
  const [providerUsed, setProviderUsed] = useState<string>('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string>('');

  const handleExtract = async () => {
    if (!file) return;

    setStatus('processing');
    setError('');
    setData(null);

    try {
      const result = await uploadInvoice(file, fileType, selectedProvider);
      
      if (result.success) {
        setData(result.data);
        setProviderUsed(result.provider);
        setStatus('success');
      } else {
        setStatus('error');
        setError(result.error || 'Unknown error occurred');
      }
    } catch (err: any) {
      setStatus('error');
      setError('Failed to process invoice');
    }
  };

  return (
    <div className="container">
      <header>
        <h1>Invoice Reader</h1>
        <p>AI-Powered Invoice Data Extraction</p>
      </header>

      <main>
        <ProviderSelector 
          selectedProvider={selectedProvider}
          onSelect={setSelectedProvider}
        />

        <FileTypeSelector 
          selectedType={fileType} 
          onSelect={(type) => {
            setFileType(type);
            setFile(null);
            setData(null);
            setStatus('idle');
          }} 
        />

        <FileUploader 
          fileType={fileType}
          selectedFile={file}
          onFileSelect={setFile}
          onExtract={handleExtract}
          isLoading={status === 'processing'}
        />

        <StatusBadge 
          status={status} 
        />

        {status === 'error' && (
          <div className="error-card card" style={{ borderColor: 'var(--error)', borderWidth: '2px', borderStyle: 'solid' }}>
            <h3 style={{ color: 'var(--error)', marginTop: 0 }}>Extraction Failed</h3>
            <p>{error}</p>
          </div>
        )}

        {data && (
          <JsonViewer 
            data={data} 
            provider={providerUsed} 
          />
        )}
      </main>

      <footer style={{ textAlign: 'center', marginTop: '4rem', color: '#64748b', fontSize: '0.875rem' }}>
        &copy; 2026 Invoice Reader AI
      </footer>
    </div>
  );
}

export default App;
