interface AvatarProps {
  username: string;
  avatarUrl?: string | null;
  size?: "sm" | "md" | "lg" | "xl";
  showVerified?: boolean;
  isVerified?: boolean;
}

// Genera un color de fondo único por username
// para que cada usuario sin foto tenga su propio color
function getUserColor(username: string): string {
  const colors = [
    "#00D4AA",
    "#7C3AED",
    "#2563EB",
    "#DC2626",
    "#D97706",
    "#059669",
    "#DB2777",
    "#0891B2",
  ];
  let hash = 0;
  for (let i = 0; i < username.length; i++) {
    hash = username.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

const sizes = {
  sm: "w-7 h-7 text-xs",
  md: "w-9 h-9 text-sm",
  lg: "w-12 h-12 text-base",
  xl: "w-20 h-20 text-2xl",
};

const badgeSizes = {
  sm: "w-3 h-3 text-[6px] -bottom-0.5 -right-0.5",
  md: "w-4 h-4 text-[7px] -bottom-0.5 -right-0.5",
  lg: "w-5 h-5 text-[9px] -bottom-0.5 -right-0.5",
  xl: "w-6 h-6 text-xs   -bottom-1   -right-1",
};

export default function Avatar({
  username,
  avatarUrl,
  size = "md",
  showVerified = false,
  isVerified = false,
}: AvatarProps) {
  const initials = username.slice(0, 2).toUpperCase();
  const bgColor = getUserColor(username);
  const sizeClass = sizes[size];
  const badgeClass = badgeSizes[size];

  return (
    <div className="relative inline-flex flex-shrink-0">
      {avatarUrl ? (
        <img
          src={avatarUrl}
          alt={`@${username}`}
          className={`${sizeClass} rounded-full object-cover ring-2 ring-border`}
          onError={(e) => {
            // Si la imagen falla, mostrar initiales
            e.currentTarget.style.display = "none";
            e.currentTarget.nextElementSibling?.removeAttribute("style");
          }}
        />
      ) : null}

      {/* Fallback con iniciales */}
      <div
        className={`${sizeClass} rounded-full flex items-center justify-center font-bold text-bg ring-2 ring-border flex-shrink-0`}
        style={{
          background: bgColor,
          display: avatarUrl ? "none" : "flex",
        }}
      >
        {initials}
      </div>

      {/* Badge de verificado */}
      {showVerified && isVerified && (
        <div
          className={`absolute ${badgeClass} rounded-full bg-accent flex items-center justify-center ring-2 ring-bg`}
          title="Tipster verificado"
        >
          <svg viewBox="0 0 10 10" className="w-2/3 h-2/3">
            <path
              d="M2 5 L4 7 L8 3"
              stroke="#0F1923"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
        </div>
      )}
    </div>
  );
}
