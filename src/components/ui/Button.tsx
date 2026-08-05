import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  isLoading = false,
  className = "",
  disabled,
  ...props
}) => {
  const variantClass = variant === "primary" ? "button-primary" : "button-secondary";

  return (
    <button
      disabled={disabled || isLoading}
      className={`button ${variantClass} ${className}`}
      {...props}
    >
      {isLoading ? (
        <span className="loading-spinner" aria-label="Processing registration...">
          ⏳ Processing...
        </span>
      ) : (
        children
      )}
    </button>
  );
};
