import * as React from "react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", label, hint, error, id, "aria-describedby": describedBy, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const messageId = `${inputId}-message`;
    return (
      <div className="form-group">
        {label && <label htmlFor={inputId} className="form-label">{label}</label>}
        <input
          id={inputId}
          ref={ref}
          aria-describedby={describedBy ?? (hint || error ? messageId : undefined)}
          aria-invalid={error ? "true" : undefined}
          className={`input ${error ? "border-error focus:ring-error/20" : ""} ${className}`}
          {...props}
        />
        {hint && !error && <span id={messageId} className="form-hint">{hint}</span>}
        {error && <span id={messageId} role="alert" className="form-error">{error}</span>}
      </div>
    );
  },
);

Input.displayName = "Input";

export { Input };
