import React, { useCallback } from 'react';
import { useDropzone, Accept } from 'react-dropzone';
import { FileType } from './FileTypeSelector';

interface Props {
  fileType: FileType;
  onFileSelect: (file: File) => void;
  onExtract: () => void;
  isLoading: boolean;
  selectedFile: File | null;
}

const FileUploader: React.FC<Props> = ({ fileType, onFileSelect, onExtract, isLoading, selectedFile }) => {

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      onFileSelect(file);
    }
  }, [onFileSelect]);

  const getAccept = (): Accept => {
    switch (fileType) {
      case 'pdf': return { 'application/pdf': ['.pdf'] };
      case 'xlsx': return { 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'], 'application/vnd.ms-excel': ['.xls'] };
      case 'docx': return { 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'], 'application/msword': ['.doc'] };
      case 'image':
      case 'handwritten': return { 'image/*': ['.jpg', '.jpeg', '.png'] };
      default: return {};
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: getAccept(),
    multiple: false
  });

  return (
    <div className="file-uploader card">
      <div {...getRootProps()} className={`dropzone ${isDragActive ? 'active' : ''}`}>
        <input {...getInputProps()} />
        {selectedFile ? (
          <div className="file-info">
            <p className="file-name">Selected: {selectedFile.name}</p>
            <p className="file-size">
              ({selectedFile.size < 1024 * 102 
                ? `${(selectedFile.size / 1024).toFixed(2)} KB` 
                : `${(selectedFile.size / 1024 / 1024).toFixed(2)} MB`
              })
            </p>
          </div>
        ) : (
          <p>Drag & drop an invoice here, or click to select</p>
        )}
      </div>

      <button 
        className="extract-btn primary" 
        onClick={onExtract} 
        disabled={!selectedFile || isLoading}
      >
        {isLoading ? 'Processing...' : 'Extract Invoice'}
      </button>
    </div>
  );
};

export default FileUploader;
