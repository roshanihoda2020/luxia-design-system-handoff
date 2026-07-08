import "../tokens/luxia-official-foundations.css";

export function LuxiaButton({
  children,
  variant = "primary",
  disabled = false,
  onClick,
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  disabled?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      className={`luxia-button luxia-button--${variant}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export function LuxiaBadge({ children }: { children: React.ReactNode }) {
  return <span className="luxia-badge">{children}</span>;
}

export function LuxiaCard({ children }: { children: React.ReactNode }) {
  return <section className="luxia-card">{children}</section>;
}
