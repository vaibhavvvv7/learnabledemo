import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
  error?: string;
  hint?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  id,
  error,
  hint,
  className = "",
  required,
  ...props
}) => {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  const ariaDescribedBy = [
    error ? errorId : null,
    hint ? hintId : null,
  ].filter(Boolean).join(" ") || undefined;

  return (
    <div className="form-group">
      <label htmlFor={id} className="form-label">
        {label}
        {required && <span className="required-star" aria-hidden="true"> *</span>}
      </label>
      {hint && (
        <span id={hintId} className="form-hint">
          {hint}
        </span>
      )}
      <input
        id={id}
        required={required}
        aria-invalid={!!error}
        aria-describedby={ariaDescribedBy}
        className={`form-input ${error ? "form-input-error" : ""} ${className}`}
        {...props}
      />
      {error && (
        <span id={errorId} className="form-error" role="alert">
          ⚠ {error}
        </span>
      )}
    </div>
  );
};
