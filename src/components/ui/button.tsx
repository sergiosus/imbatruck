import * as React from 'react';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  size?: 'default' | 'sm' | 'lg';
}

const className = {
  base: 'inline-flex items-center justify-center rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  variants: {
    default: 'bg-primary text-primary-foreground hover:bg-primary/90',
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
    outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
    ghost: 'hover:bg-accent hover:text-accent-foreground',
    destructive: 'bg-destructive text-white hover:bg-destructive/90',
  },
  sizes: {
    default: 'h-10 px-4 py-2',
    sm: 'h-8 rounded-md px-3 text-sm',
    lg: 'h-12 rounded-lg px-8 text-base',
  },
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className: cn, variant = 'default', size = 'default', ...props }, ref) => (
    <button
      ref={ref}
      className={`${className.base} ${className.variants[variant]} ${className.sizes[size]} ${cn || ''}`}
      {...props}
    />
  )
);
Button.displayName = 'Button';

export { Button };
