import React from 'react';

export type Status = 'idle' | 'processing' | 'success' | 'error';

interface Props {
  status: Status;
  message?: string;
}

const StatusBadge: React.FC<Props> = ({ status }) => {
  const config = {
    idle: { label: 'Idle', color: 'grey' },
    processing: { label: 'Processing', color: 'yellow' },
    success: { label: 'Success', color: 'green' },
    error: { label: 'Error', color: 'red' },
  };

  const { label, color } = config[status];

  return (
    <div className={`status-badge ${color}`}>
      <span className="dot"></span>
      <span className="label">{label}</span>
    </div>
  );
};

export default StatusBadge;
