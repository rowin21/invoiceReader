import { useState } from 'react';
import FileTypeSelector, { FileType } from './components/FileTypeSelector';
import FileUploader from './components/FileUploader';
import ProviderSelector from './components/ProviderSelector';
import StatusBadge, { Status } from './components/StatusBadge';
import JsonViewer from './components/JsonViewer';
import MultiResultViewer from './components/MultiResultViewer';
import { uploadInvoice } from './services/api';
import { Invoice } from './types/invoice';
import './index.css';

function App() {
  const [fileType, setFileType] = useState<FileType>('pdf');
  const [selectedProvider, setSelectedProvider] = useState<string>('gemini');
  const [file, setFile] = useState<File | null>(null);
  const [data, setData] = useState<Invoice | null>(null);
  const [multiResults, setMultiResults] = useState<Record<string, { data: Invoice | null; error: string | null; duration?: number }> | null>(null);
  const [providerUsed, setProviderUsed] = useState<string>('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string>('');
  const [duration, setDuration] = useState<number | null>(null);

  const handleExtract = async () => {
    if (!file) return;

    setStatus('processing');
    setError('');
    setData(null);
    setMultiResults(null);
    setDuration(null);

    const startTime = Date.now();

    if (selectedProvider === 'all') {
      const providers = ['gemini', 'claude', 'openai'];
      const results: Record<string, { data: Invoice | null; error: string | null; duration?: number }> = {
        gemini: { data: null, error: null },
        claude: { data: null, error: null },
        openai: { data: null, error: null },
      };
      setMultiResults({ ...results });

      await Promise.all(
        providers.map(async (p) => {
          const pStartTime = Date.now();
          try {
            const result = await uploadInvoice(file, fileType, p);
            const pDuration = (Date.now() - pStartTime) / 1000;
            
            const resultEntry = result.success && result.data 
              ? { data: result.data, error: null, duration: pDuration }
              : { data: null, error: result.error || 'Failed', duration: pDuration };

            setMultiResults(prev => ({
              ...prev,
              [p]: resultEntry
            }));
          } catch (err: any) {
            const pDuration = (Date.now() - pStartTime) / 1000;
            setMultiResults(prev => ({
              ...prev,
              [p]: { data: null, error: err.message, duration: pDuration }
            }));
          }
        })
      );
      
      setProviderUsed('all');
      setStatus('success');
      setDuration((Date.now() - startTime) / 1000);
      return;
    }

    try {
      const result = await uploadInvoice(file, fileType, selectedProvider);
      const endTime = Date.now();
      setDuration((endTime - startTime) / 1000);
      
      if (result.success && result.data) {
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
          onSelect={(provider) => {
            setSelectedProvider(provider);
            setData(null);
            setMultiResults(null);
            setStatus('idle');
            setDuration(null);
          }}
        />

        <FileTypeSelector 
          selectedType={fileType} 
          onSelect={(type) => {
            setFileType(type);
            setFile(null);
            setData(null);
            setMultiResults(null);
            setStatus('idle');
            setDuration(null);
          }} 
        />

        <FileUploader 
          fileType={fileType}
          selectedFile={file}
          onFileSelect={(f) => {
            setFile(f);
            setData(null);
            setMultiResults(null);
            setStatus('idle');
            setDuration(null);
          }}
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

        {selectedProvider === 'all' ? (
          multiResults && <MultiResultViewer results={multiResults} />
        ) : (
          data && (
            <JsonViewer 
              data={data} 
              provider={providerUsed} 
              duration={duration || undefined}
            />
          )
        )}
      </main>

      <footer style={{ textAlign: 'center', marginTop: '4rem', color: '#64748b', fontSize: '0.875rem' }}>
        &copy; 2026 Invoice Reader AI
      </footer>
    </div>
  );
}

export default App;
