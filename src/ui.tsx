import { cloneElement, isValidElement, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactElement } from 'react';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { asChild?: boolean; variant?: string };

export function Button({ asChild, children, className = '', variant, ...rest }: ButtonProps) {
  if (asChild && isValidElement(children)) {
    const child = children as ReactElement<{ className?: string }>;
    return cloneElement(child, { className: `ui-button ${child.props.className ?? ''}`.trim() });
  }
  return <button className={`ui-button ${className}`.trim()} data-variant={variant} {...rest}>{children}</button>;
}

export function Input({ className = '', ...rest }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={`ui-input ${className}`.trim()} {...rest} />;
}
