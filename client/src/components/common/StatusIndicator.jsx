import React from 'react';

const StatusIndicator = ({ isOnline = false, showLabel = true, className = '' }) => {
  return (
    <div className={`inline-flex items-center gap-1.5 ${className}`}>
      <span className="relative flex h-2 w-2">
        {isOnline && (
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        )}
        <span
          className={`relative inline-flex rounded-full h-2 w-2 ${
            isOnline ? 'bg-emerald-500' : 'bg-slate-400 dark:bg-slate-600'
          }`}
        ></span>
      </span>
      {showLabel && (
        <span
          className={`text-xs font-medium ${
            isOnline
              ? 'text-emerald-600 dark:text-emerald-400'
              : 'text-slate-400 dark:text-slate-500'
          }`}
        >
          {isOnline ? 'Active now' : 'Offline'}
        </span>
      )}
    </div>
  );
};

export default StatusIndicator;
