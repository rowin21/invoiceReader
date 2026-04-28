import React from 'react';

export type FileType = 'pdf' | 'xlsx' | 'docx' | 'image' | 'handwritten';

interface Props {
  selectedType: FileType;
  onSelect: (type: FileType) => void;
}

const FileTypeSelector: React.FC<Props> = ({ selectedType, onSelect }) => {
  const types: { id: FileType; label: string }[] = [
    { id: 'pdf', label: 'PDF' },
    { id: 'xlsx', label: 'XLSX' },
    { id: 'docx', label: 'DOCX' },
    { id: 'image', label: 'JPG / PNG' },
    { id: 'handwritten', label: 'Handwritten' },
  ];

  return (
    <div className="file-type-selector">
      <div className="tabs">
        {types.map((type) => (
          <button
            key={type.id}
            className={`tab-btn ${selectedType === type.id ? 'active' : ''}`}
            onClick={() => onSelect(type.id)}
          >
            {type.label}
          </button>
        ))}
      </div>
      {selectedType === 'handwritten' && (
        <p className="note">Works with scanned or photographed handwritten invoices</p>
      )}
    </div>
  );
};

export default FileTypeSelector;
