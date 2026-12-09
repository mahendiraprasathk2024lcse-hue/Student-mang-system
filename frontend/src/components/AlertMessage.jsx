import React from 'react';

/**
 * Reusable alert banner.
 * type: 'success' | 'danger' | 'warning' | 'info'
 */
export default function AlertMessage({ type = 'success', message, onClose }) {
  if (!message) return null;

  return (
    <div className={`alert alert-${type} alert-dismissible fade show`} role="alert">
      {message}
      {onClose && (
        <button
          type="button"
          className="btn-close"
          aria-label="Close"
          onClick={onClose}
        ></button>
      )}
    </div>
  );
}
