
interface LoaderProps {
  size?: "sm" | "md" | "lg";
  label?: string;
  fullScreen?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: "h-5 w-5 border-2",
  md: "h-8 w-8 border-[3px]",
  lg: "h-12 w-12 border-4",
};

export default function Loader({
  size = "md",
  label = "Loading...",
  fullScreen = false,
  className = "",
}: LoaderProps) {
  const loader = (
    <div
      className={`flex items-center gap-3 ${className}`}
      role="status"
      aria-live="polite"
    >
      <span
        className={`shrink-0 animate-spin rounded-full border-[#dceee6] border-t-[#087e75] ${sizeClasses[size]}`}
        aria-hidden="true"
      />

      <span className="text-sm font-medium text-[#71817b]">
        {label}
      </span>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f8f7] p-6">
        {loader}
      </div>
    );
  }

  return loader;
}
