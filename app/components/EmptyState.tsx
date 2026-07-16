import Link from "next/link";

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  href?: string;
  hrefLabel?: string;
}

export default function EmptyState({
  title,
  description,
  icon = "⚠️",
  href,
  hrefLabel,
}: EmptyStateProps) {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-6">
      <div className="text-center max-w-sm space-y-3">
        <div className="text-4xl">{icon}</div>

        <h2 className="text-xl font-semibold text-text">{title}</h2>

        {description && <p className="text-text-muted">{description}</p>}

        {href && hrefLabel && (
          <Link
            href={href}
            className="inline-block text-accent hover:underline text-sm"
          >
            {hrefLabel}
          </Link>
        )}
      </div>
    </div>
  );
}
