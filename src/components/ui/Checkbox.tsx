import React from "react";

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: React.ReactNode;
  id: string;
  error?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  label,
  id,
  error,
  className = "",
  required,
  ...props
}) => {
  const errorId = `${id}-error`;

  return (
    <div className="form-group-checkbox">
      <div className="checkbox-row">
        <input
          type="checkbox"
          id={id}
          required={required}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className={`form-checkbox ${error ? "form-checkbox-error" : ""} ${className}`}
          {...props}
        />
        <label htmlFor={id} className="checkbox-label">
          {label}
          {required && <span className="required-star" aria-hidden="true"> *</span>}
        </label>
      </div>
      {error && (
        <span id={errorId} className="form-error" role="alert">
          ⚠ {error}
        </span>
      )}
    </div>
  );
};
