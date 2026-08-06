import * as React from "react";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className = "", label, hint, error, id, "aria-describedby": describedBy, ...props }, ref) => {
    const generatedId = React.useId();
    const textareaId = id ?? generatedId;
    const messageId = `${textareaId}-message`;
    return (
      <div className="form-group">
        {label && <label htmlFor={textareaId} className="form-label">{label}</label>}
        <textarea
          id={textareaId}
          ref={ref}
          aria-describedby={describedBy ?? (hint || error ? messageId : undefined)}
          aria-invalid={error ? "true" : undefined}
          className={`textarea ${error ? "border-error focus:ring-error/20" : ""} ${className}`}
          {...props}
        />
        {hint && !error && <span id={messageId} className="form-hint">{hint}</span>}
        {error && <span id={messageId} role="alert" className="form-error">{error}</span>}
      </div>
    );
  },
);

Textarea.displayName = "Textarea";

export { Textarea };
