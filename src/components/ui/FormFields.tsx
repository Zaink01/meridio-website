import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export interface FormFieldProps {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: ReactNode;
}

export function FormField({ id, label, optional = false, error, children }: FormFieldProps) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="flex items-baseline justify-between gap-2 text-sm font-medium text-[var(--text-on-light)]"
      >
        <span>{label}</span>
        {optional ? (
          <span className="font-mono text-[0.75rem] font-normal text-[var(--text-on-light-muted)]">
            Optional
          </span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p role="alert" className="text-sm text-[var(--status-error)]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const inputBaseClasses =
  'w-full rounded-[var(--radius-input)] border border-[var(--border-light)] bg-[var(--surface-elevated)] px-4 py-3 text-base text-[var(--text-on-light)] placeholder:text-[var(--text-on-light-muted)]/75 transition-colors focus:border-[var(--accent-primary)] disabled:opacity-60';

export function TextInput({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(inputBaseClasses, 'min-h-[3rem]', className)} {...props} />;
}

export function TextArea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea className={cn(inputBaseClasses, 'min-h-[8rem] resize-y', className)} {...props} />
  );
}

export interface RadioOption {
  readonly value: string;
  readonly label: string;
}

export interface RadioCardGroupProps {
  name: string;
  legend: string;
  options: readonly RadioOption[];
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  error?: string;
}

export function RadioCardGroup({
  name,
  legend,
  options,
  value,
  onChange,
  disabled = false,
  error,
}: RadioCardGroupProps) {
  return (
    <fieldset className="space-y-2.5" disabled={disabled}>
      <legend className="text-sm font-medium text-[var(--text-on-light)]">{legend}</legend>
      <div className="grid gap-2.5">
        {options.map((option) => {
          const isSelected = value === option.value;
          const optionId = `${name}-${option.value}`;
          return (
            <label
              key={option.value}
              htmlFor={optionId}
              className={cn(
                'flex min-h-[3rem] cursor-pointer items-center gap-3 rounded-[var(--radius-input)] border px-4 py-3 text-[0.9375rem] transition-colors',
                isSelected
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-tint)]/55 text-[var(--text-on-light)] font-medium'
                  : 'border-[var(--border-light)] bg-[var(--surface-elevated)] text-[var(--text-on-light)] hover:border-[var(--text-on-light-muted)]'
              )}
            >
              <input
                id={optionId}
                type="radio"
                name={name}
                value={option.value}
                checked={isSelected}
                onChange={() => onChange(option.value)}
                className="h-4 w-4 accent-[var(--accent-primary)]"
              />
              <span>{option.label}</span>
            </label>
          );
        })}
      </div>
      {error ? (
        <p role="alert" className="text-sm text-[var(--status-error)]">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
