import { forwardRef } from 'react';

const FormInput = forwardRef(function FormInput(
  { label, error, helperText, id, as = 'input', className = '', children, ...props },
  ref
) {
  const fieldId = id || props.name;
  const Component = as;

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={fieldId} className="mb-1.5 block text-xs font-semibold text-[#203247]">
          {label}
          {props.required && <span className="ml-0.5 text-rose-500">*</span>}
        </label>
      )}
      <Component
        id={fieldId}
        ref={ref}
        className={`input-field ${
          error ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200' : ''
        } ${className}`}
        {...props}
      >
        {children}
      </Component>
      {error && <p className="mt-1 text-xs font-medium text-rose-600">{error}</p>}
      {!error && helperText && <p className="mt-1 text-xs text-[#64748B]">{helperText}</p>}
    </div>
  );
});

export default FormInput;
