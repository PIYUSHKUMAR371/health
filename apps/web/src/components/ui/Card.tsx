
import type { HTMLAttributes, ReactNode } from "react";

type CardVariant = "default" | "outlined" | "elevated";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: CardVariant;
  padding?: "none" | "sm" | "md" | "lg";
  hoverable?: boolean;
}

const variantClasses: Record<CardVariant, string> = {
  default: "border border-[#e6ece9] bg-white shadow-sm",
  outlined: "border border-[#dce6e1] bg-white",
  elevated: "border border-[#e6ece9] bg-white shadow-md",
};

const paddingClasses = {
  none: "p-0",
  sm: "p-3 sm:p-4",
  md: "p-4 sm:p-5",
  lg: "p-5 sm:p-7",
};

export default function Card({
  children,
  variant = "default",
  padding = "md",
  hoverable = false,
  className = "",
  ...props
}: CardProps) {
  return (
    <div
      className={`min-w-0 rounded-2xl transition-shadow duration-200 ${
        variantClasses[variant]
      } ${paddingClasses[padding]} ${
        hoverable ? "hover:shadow-md" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
