// @ts-nocheck
import "../tokens/luxia-design-system.css";

type ReactNode = React.ReactNode;

export type LuxiaButtonVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "icon"
  | "chat"
  | "success"
  | "danger"
  | "back"
  | "secondaryIcon"
  | "tertiaryDanger";

export type LuxiaButtonState = "default" | "hoverPreview" | "activePreview";

export type LuxiaButtonProps = {
  variant?: LuxiaButtonVariant;
  state?: LuxiaButtonState;
  disabled?: boolean;
  icon?: ReactNode;
  children?: ReactNode;
  ariaLabel?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
};

const VARIANT_CLASS: Record<LuxiaButtonVariant, string> = {
  primary: "luxia-button--primary",
  secondary: "luxia-button--secondary",
  tertiary: "luxia-button--tertiary",
  icon: "luxia-button--icon",
  chat: "luxia-button--chat",
  success: "luxia-button--success",
  danger: "luxia-button--danger",
  back: "luxia-button--back",
  secondaryIcon: "luxia-button--secondary-icon",
  tertiaryDanger: "luxia-button--tertiary-danger",
};

const STATE_CLASS: Record<Exclude<LuxiaButtonState, "default">, string> = {
  hoverPreview: "is-hover-preview",
  activePreview: "is-active-preview",
};

export function LuxiaButton({
  variant = "primary",
  state = "default",
  disabled = false,
  icon,
  children,
  ariaLabel,
  type = "button",
  onClick,
}: LuxiaButtonProps) {
  const iconOnly = !children;
  const stateClass = state === "default" ? "" : STATE_CLASS[state];

  if (iconOnly && !ariaLabel) {
    throw new Error("Icon-only LuxiaButton requires ariaLabel.");
  }

  return (
    <button
      type={type}
      className={`luxia-button ${VARIANT_CLASS[variant]} ${stateClass}`.trim()}
      disabled={disabled}
      aria-label={iconOnly ? ariaLabel : undefined}
      onClick={onClick}
    >
      {icon ? <span className="button-icon" aria-hidden="true">{icon}</span> : null}
      {children}
    </button>
  );
}

export function EditIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <path d="M4 20h4l10-10-4-4L4 16v4z" />
      <path d="M13 7l4 4" />
    </svg>
  );
}

export function MicrophoneIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <path d="M12 15a4 4 0 0 0 4-4V7a4 4 0 1 0-8 0v4a4 4 0 0 0 4 4z" />
      <path d="M6 11a6 6 0 0 0 12 0" />
      <path d="M12 17v4" />
      <path d="M9 21h6" />
    </svg>
  );
}

export function ChevronLeftIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <path d="m15 6-6 6 6 6" />
    </svg>
  );
}

export function ChevronRightIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

export function LuxiaButtonExamples() {
  return (
    <div className="component-matrix button-matrix">
      <LuxiaButton variant="primary">Button primary</LuxiaButton>
      <LuxiaButton variant="secondary">Button secondary</LuxiaButton>
      <LuxiaButton variant="tertiary">Button Tertiary</LuxiaButton>
      <LuxiaButton variant="icon" icon={<EditIcon />} ariaLabel="Edit" />
      <LuxiaButton variant="chat" icon={<MicrophoneIcon />} ariaLabel="Microphone" />
      <LuxiaButton variant="success">Button active</LuxiaButton>
      <LuxiaButton variant="danger">Button alert</LuxiaButton>
      <LuxiaButton variant="back" icon={<ChevronLeftIcon />}>
        Button back
      </LuxiaButton>
      <LuxiaButton variant="secondaryIcon" icon={<ChevronRightIcon />}>
        Secondary icon
      </LuxiaButton>
    </div>
  );
}

export function LuxiaBadge({ children }: { children: ReactNode }) {
  return <span className="luxia-badge">{children}</span>;
}

export function LuxiaCard({ children }: { children: ReactNode }) {
  return <section className="luxia-card">{children}</section>;
}
