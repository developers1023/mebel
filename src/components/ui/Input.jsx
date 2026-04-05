// src/components/ui/Input.jsx
import React from 'react';

const Input = ({
  type = 'text',
  placeholder = '',
  value,
  onChange,
  label,
  error,
  required = false,
  className = ''
}) => {
  return (
    <div className="input-wrapper">
      {label && (
        <label className="input-label">
          {label}
          {required && <span className="required-star">*</span>}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`input-field ${error ? 'input-error' : ''} ${className}`}
      />
      {error && <span className="input-error-message">{error}</span>}
    </div>
  );
};

export default Input;