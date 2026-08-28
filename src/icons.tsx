import type { CSSProperties } from "react";
import type { Priority, Status } from "./types";

type IconProps = {
  size?: number;
  className?: string;
};

function Svg({
  size = 16,
  className,
  children,
}: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
    >
      {children}
    </svg>
  );
}

export function InboxIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M2.5 4.5h11v8.2a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1V4.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M2.5 4.5 5.2 2.4h5.6l2.7 2.1"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M2.5 9.2h2.4l.8 1.6h4.6l.8-1.6h2.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function IssuesIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect
        x="2.5"
        y="2.5"
        width="11"
        height="11"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M5 8.1 7 10l4-4.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="7" cy="7" r="4.2" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M10.2 10.2 13.2 13.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M8 3.2v9.6M3.2 8h9.6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function DotsIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="3.5" cy="8" r="1.1" fill="currentColor" />
      <circle cx="8" cy="8" r="1.1" fill="currentColor" />
      <circle cx="12.5" cy="8" r="1.1" fill="currentColor" />
    </Svg>
  );
}

export function LinkIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M6.4 9.6 5.2 10.8a2.3 2.3 0 1 1-3.2-3.2L4.4 5.2a2.3 2.3 0 0 1 3.3 0"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M9.6 6.4 10.8 5.2a2.3 2.3 0 1 1 3.2 3.2L11.6 10.8a2.3 2.3 0 0 1-3.3 0"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function BellIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M8 2.8a3.6 3.6 0 0 1 3.6 3.6c0 2.4.8 3.2 1.2 3.8H3.2c.4-.6 1.2-1.4 1.2-3.8A3.6 3.6 0 0 1 8 2.8Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M6.4 13.1a1.7 1.7 0 0 0 3.2 0"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M10 3.6 5.6 8 10 12.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function GearIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="8" cy="8" r="2.1" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M8 2.4v1.4M8 12.2v1.4M2.4 8h1.4M12.2 8h1.4M4 4l1 1M11 11l1 1M12 4l-1 1M5 11l-1 1"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function GitHubIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="8" cy="8" r="5.4" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M6.2 11.2c.4-1.8.4-2.4-.8-3.2M9.8 11.2c-.4-1.8-.4-2.4.8-3.2"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M6.4 6.2c.8-.8 2.4-.8 3.2 0"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6 4.2 12 8 6 11.8V4.2Z" fill="currentColor" />
    </Svg>
  );
}

export function PauseIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5.2 4h1.8v8H5.2V4ZM9 4h1.8v8H9V4Z" fill="currentColor" />
    </Svg>
  );
}

export function LinearMark({
  size = 16,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
    >
      <path d="M8 1.4 14.6 8 8 14.6 1.4 8 8 1.4Z" fill="#5E6AD2" />
    </svg>
  );
}

export function StatusGlyph({
  status,
  size = 14,
}: {
  status: Status;
  size?: number;
}) {
  const color: Record<Status, string> = {
    todo: "var(--todo)",
    "in-progress": "var(--in-progress)",
    "in-review": "var(--in-review)",
    done: "var(--done)",
  };
  if (status === "done") {
    return (
      <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden>
        <circle cx="7" cy="7" r="5.2" fill={color.done} />
        <path
          d="M4.4 7.1 6.2 8.8 9.6 5.2"
          stroke="#0F1011"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (status === "in-progress") {
    return (
      <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden>
        <circle cx="7" cy="7" r="5.2" stroke={color["in-progress"]} strokeWidth="1.5" />
        <path d="M7 1.8A5.2 5.2 0 0 1 12.2 7H7V1.8Z" fill={color["in-progress"]} />
      </svg>
    );
  }
  if (status === "in-review") {
    return (
      <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden>
        <circle cx="7" cy="7" r="5.2" stroke={color["in-review"]} strokeWidth="1.5" />
        <path d="M7 1.8A5.2 5.2 0 1 1 1.8 7H7V1.8Z" fill={color["in-review"]} />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden>
      <circle cx="7" cy="7" r="5.2" stroke={color.todo} strokeWidth="1.5" />
    </svg>
  );
}

export function PriorityGlyph({
  priority,
  size = 14,
}: {
  priority: Priority;
  size?: number;
}) {
  const fill = (n: 1 | 2 | 3) => {
    if (priority === "urgent") return "var(--urgent)";
    if (priority === "high") return n >= 1 ? "var(--high)" : "transparent";
    if (priority === "medium") return n <= 2 ? "var(--medium)" : "var(--border)";
    if (priority === "low") return n === 1 ? "var(--low)" : "var(--border)";
    return "var(--border)";
  };
  const style = (n: 1 | 2 | 3): CSSProperties => ({ fill: fill(n) });
  if (priority === "none") {
    return (
      <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden>
        <circle cx="3" cy="7" r="1" fill="var(--text-4)" />
        <circle cx="7" cy="7" r="1" fill="var(--text-4)" />
        <circle cx="11" cy="7" r="1" fill="var(--text-4)" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden>
      <rect x="2" y="8.5" width="2.4" height="3.2" rx="0.6" style={style(1)} />
      <rect x="5.8" y="6" width="2.4" height="5.7" rx="0.6" style={style(2)} />
      <rect x="9.6" y="3.3" width="2.4" height="8.4" rx="0.6" style={style(3)} />
    </svg>
  );
}

export const statusLabel: Record<Status, string> = {
  todo: "Todo",
  "in-progress": "In Progress",
  "in-review": "In Review",
  done: "Done",
};

export const priorityLabel: Record<Priority, string> = {
  urgent: "Urgent",
  high: "High",
  medium: "Medium",
  low: "Low",
  none: "No priority",
};
