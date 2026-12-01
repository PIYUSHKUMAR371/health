
interface UserAvatarProps {
  name?: string;
  imageUrl?: string | null;
  size?: "sm" | "md" | "lg" | "xl";
  showStatus?: boolean;
  status?: "online" | "offline" | "busy";
  className?: string;
}

const sizeClasses = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-14 w-14 text-lg",
  xl: "h-20 w-20 text-2xl",
};

const statusClasses = {
  online: "bg-emerald-500",
  offline: "bg-slate-400",
  busy: "bg-amber-500",
};

export default function UserAvatar({
  name,
  imageUrl,
  size = "md",
  showStatus = false,
  status = "offline",
  className = "",
}: UserAvatarProps) {
  const initials =
    name
      ?.trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "U";

  return (
    <div
      className={`relative inline-flex shrink-0 ${className}`}
      role="img"
      aria-label={name ? `${name}'s profile` : "User profile"}
    >
      {imageUrl ? (
        <img
          src={imageUrl}
          alt=""
          className={`${sizeClasses[size]} rounded-full border border-[#e6ece9] object-cover`}
        />
      ) : (
        <div
          className={`grid ${sizeClasses[size]} place-items-center rounded-full bg-[#dceee6] font-semibold text-[#287765]`}
          aria-hidden="true"
        >
          {initials}
        </div>
      )}

      {showStatus && (
        <span
          className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white ${statusClasses[status]}`}
          aria-label={`Status: ${status}`}
          title={status}
        />
      )}
    </div>
  );
}
