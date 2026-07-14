// @ts-nocheck
import { useEffect, useMemo, useRef, useState } from "react";
import "../tokens/luxia-design-system.css";

type ReactNode = React.ReactNode;

export type LuxiaButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "tertiary"
  | "ghost"
  | "link"
  | "text"
  | "icon"
  | "chat"
  | "success"
  | "danger"
  | "back"
  | "secondaryIcon"
  | "tertiaryDanger";

export type LuxiaButtonState = "default" | "hoverPreview" | "activePreview";
export type LuxiaButtonSize = "md" | "compact" | "toolbar";

export type LuxiaButtonProps = {
  variant?: LuxiaButtonVariant;
  state?: LuxiaButtonState;
  size?: LuxiaButtonSize;
  disabled?: boolean;
  loading?: boolean;
  selected?: boolean;
  pill?: boolean;
  icon?: ReactNode;
  children?: ReactNode;
  ariaLabel?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
};

const VARIANT_CLASS: Record<LuxiaButtonVariant, string> = {
  primary: "luxia-button--primary",
  secondary: "luxia-button--secondary",
  outline: "luxia-button--outline",
  tertiary: "luxia-button--tertiary",
  ghost: "luxia-button--ghost",
  link: "luxia-button--link",
  text: "luxia-button--text",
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

const SIZE_CLASS: Record<LuxiaButtonSize, string> = {
  md: "",
  compact: "luxia-button--compact",
  toolbar: "luxia-button--toolbar",
};

export function LuxiaButton({
  variant = "primary",
  state = "default",
  size = "md",
  disabled = false,
  loading = false,
  selected = false,
  pill = false,
  icon,
  children,
  ariaLabel,
  type = "button",
  onClick,
}: LuxiaButtonProps) {
  const iconOnly = !children;
  const stateClass = state === "default" ? "" : STATE_CLASS[state];
  const sizeClass = SIZE_CLASS[size];
  const loadingClass = loading ? "luxia-button--loading" : "";
  const selectedClass = selected ? "is-selected" : "";
  const pillClass = pill ? "luxia-button--pill" : "";

  if (iconOnly && !ariaLabel) {
    throw new Error("Icon-only LuxiaButton requires ariaLabel.");
  }

  return (
    <button
      type={type}
      className={`luxia-button ${VARIANT_CLASS[variant]} ${sizeClass} ${pillClass} ${stateClass} ${loadingClass} ${selectedClass}`.trim()}
      disabled={disabled || loading}
      aria-pressed={selected ? true : undefined}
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
      <LuxiaButton variant="outline">Button outline</LuxiaButton>
      <LuxiaButton variant="tertiary">Button Tertiary</LuxiaButton>
      <LuxiaButton variant="ghost">Button ghost</LuxiaButton>
      <LuxiaButton variant="link">Button link</LuxiaButton>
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
      <LuxiaButton variant="primary" loading>
        Saving...
      </LuxiaButton>
      <LuxiaButton variant="secondary" selected>
        Selected
      </LuxiaButton>
      <LuxiaButton variant="secondary" size="compact">
        Compact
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

export type LuxiaMenuItem = {
  key: string;
  label: string;
  destructive?: boolean;
  disabled?: boolean;
};

export function LuxiaActionMenu({
  triggerLabel,
  items,
  onSelect,
}: {
  triggerLabel: string;
  items: LuxiaMenuItem[];
  onSelect?: (key: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuId = useMemo(
    () => `luxia-menu-${Math.random().toString(36).slice(2, 9)}`,
    []
  );

  useEffect(() => {
    function onDocumentPointer(event: MouseEvent) {
      if (!open) return;
      if (!triggerRef.current) return;
      if (triggerRef.current.contains(event.target as Node)) return;
      setOpen(false);
    }

    function onEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", onDocumentPointer);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onDocumentPointer);
      document.removeEventListener("keydown", onEscape);
    };
  }, [open]);

  return (
    <div style={{ position: "relative", display: "inline-grid" }}>
      <button
        ref={triggerRef}
        type="button"
        className="luxia-button luxia-button--icon luxia-menu-trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={triggerLabel}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setOpen(true);
          }
        }}
      >
        <span aria-hidden="true">⋯</span>
      </button>
      {open ? (
        <div
          id={menuId}
          role="menu"
          className="luxia-action-menu"
          style={{ position: "absolute", top: "calc(100% + 8px)", right: 0 }}
        >
          {items.map((item) => (
            <button
              key={item.key}
              type="button"
              role="menuitem"
              className={`luxia-menu-item ${item.destructive ? "luxia-menu-item--destructive" : ""}`.trim()}
              disabled={item.disabled}
              onClick={() => {
                setOpen(false);
                onSelect?.(item.key);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function LuxiaDialog({
  open,
  title,
  description,
  children,
  onClose,
}: {
  open: boolean;
  title: string;
  description?: string;
  children: ReactNode;
  onClose: () => void;
}) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();

    function onEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="luxia-overlay" role="presentation" onClick={onClose}>
      <section
        className="luxia-dialog luxia-form-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="luxia-dialog-title"
        aria-describedby={description ? "luxia-dialog-description" : undefined}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="luxia-dialog__header">
          <div>
            <h3 id="luxia-dialog-title" className="luxia-dialog__title luxia-type-heading-md">
              {title}
            </h3>
            {description ? (
              <p id="luxia-dialog-description" className="luxia-dialog__description luxia-type-body-sm">
                {description}
              </p>
            ) : null}
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="luxia-button luxia-button--icon"
            aria-label="Close dialog"
            onClick={onClose}
          >
            ✕
          </button>
        </header>
        <div className="luxia-popup__body">{children}</div>
      </section>
    </div>
  );
}

export function LuxiaPreviewDrawer({
  open,
  title,
  children,
  onClose,
}: {
  open: boolean;
  title: string;
  children: ReactNode;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <aside className="luxia-preview-drawer" role="dialog" aria-modal="true" aria-label={title}>
      <div className="luxia-dialog__header">
        <h3 className="luxia-dialog__title luxia-type-heading-md">{title}</h3>
        <LuxiaButton variant="icon" ariaLabel="Close drawer" onClick={onClose}>
          ✕
        </LuxiaButton>
      </div>
      <div className="luxia-popup__body">{children}</div>
    </aside>
  );
}

export function LuxiaFormField({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="luxia-field">
      <span className="luxia-field__label">{label}</span>
      {children}
      {error ? <span className="luxia-field__error">{error}</span> : null}
      {!error && hint ? <span className="luxia-field__hint">{hint}</span> : null}
    </label>
  );
}

export function LuxiaStatusBadge({
  tone = "info",
  children,
}: {
  tone?: "info" | "success" | "error" | "warning" | "inactive";
  children: ReactNode;
}) {
  return <span className={`luxia-badge luxia-badge--${tone}`}>{children}</span>;
}
