import React from "react";

export type ButtonVariant =
  | "default"
  | "outline"
  | "ghost"
  | "secondary"
  | (string & {});

export type ButtonSize = "sm" | "lg" | "icon" | (string & {});

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

const baseClasses =
  "inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

const variantClasses: Record<string, string> = {
  default: "bg-cyan-400 text-black hover:bg-cyan-500",
  outline:
    "border border-cyan-400 text-cyan-400 bg-transparent hover:bg-cyan-400 hover:text-black",
  ghost: "bg-transparent hover:bg-accent hover:text-accent-foreground",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/90",
};

const sizeClasses: Record<string, string> = {
  sm: "px-4 py-2 text-sm",
  lg: "px-8 py-6 text-lg",
  icon: "h-10 w-10 p-0",
};

export function buttonVariants(options?: { variant?: ButtonVariant; size?: ButtonSize }) {
  const { variant = "default", size = "sm" } = options || {};
  const variantClass = variantClasses[variant] ?? variantClasses.default;
  const sizeClass = sizeClasses[size] ?? "";
  return `${baseClasses} ${variantClass} ${sizeClass}`.trim();
}

export const Button: React.FC<ButtonProps> = ({
  asChild,
  variant = "default",
  size = "sm",
  className = "",
  children,
  ...props
}) => {
  const classes = `${buttonVariants({ variant, size })} ${className}`.trim();

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement<any>, {
      className: `${classes} ${((children as React.ReactElement<any>).props?.className) || ""}`,
      ...(props as any),
    });
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
};
