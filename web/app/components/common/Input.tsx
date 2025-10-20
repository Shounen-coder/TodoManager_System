'use client';

import { InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label className="text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`
            px-4 py-2.5 rounded-lg
            bg-surface-light dark:bg-surface-dark
            border border-gray-300/20 dark:border-gray-700/20
            text-text-primary-light dark:text-text-primary-dark
            placeholder:text-text-secondary-light dark:placeholder:text-text-secondary-dark
            focus:outline-none focus:border-accent
            transition-colors duration-200
            ${error ? 'border-error' : ''}
            ${className}
          `}
          {...props}
        />
        {error && (
          <span className="text-sm text-error">{error}</span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
