import React, { forwardRef } from "react";

// var sizes
type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

//
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  isLoading?: boolean;
}
//sty
const variantStyles: Record<Variant, React.CSSProperties> = {
  primary: {
    backgroundColor: "#2563eb",
    color: "#fff",
  },
  secondary: {
    backgroundColor: "#6b7280",
    color: "#fff",
  },
  ghost: {
    backgroundColor: "transparent",
    border: "1px solid #9ca3af",
    color: "#111",
  },
  danger: {
    backgroundColor: "#dc2626",
    color: "#fff",
  },
};

const sizeStyles: Record<Size, React.CSSProperties> = {
  sm: {
    padding: "6px 10px",
    fontSize: "12px",
  },
  md: {
    padding: "10px 16px",
    fontSize: "14px",
  },
  lg: {
    padding: "14px 20px",
    fontSize: "16px",
  },
};
//btns
const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      isLoading = false,
      disabled,
      children,
      style,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={isLoading || disabled}
        style={{
          border: "none",
          borderRadius: "6px",
          cursor: isLoading ? "not-allowed" : "pointer",
          opacity: isLoading ? 0.6 : 1,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "6px",
          ...variantStyles[variant],
          ...sizeStyles[size],
          ...style,
        }}
        {...props}
      >
        {isLoading ? (
          <>
            <span
              style={{
                width: "14px",
                height: "14px",
                border: "2px solid white",
                borderTop: "2px solid transparent",
                borderRadius: "50%",
                display: "inline-block",
                animation: "spin 1s linear infinite",
              }}
            />
            Loading...
          </>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;