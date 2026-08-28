import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { people } from "../data";
import {
  BellIcon,
  InboxIcon,
  IssuesIcon,
  LinearMark,
  PlusIcon,
  SearchIcon,
} from "../icons";
import { PersonById } from "./Avatar";
import type { NavId } from "../types";

export function Sidebar({
  active,
  unread,
  locked,
}: {
  active: NavId;
  unread: number;
  locked?: boolean;
}) {
  const go = (to: string) => (locked ? undefined : to);

  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <div className="workspace">
          <LinearMark size={16} className="workspace-mark" />
          Acme
        </div>
        <button className="icon-btn" type="button" aria-label="Search" tabIndex={locked ? -1 : 0}>
          <SearchIcon />
        </button>
        <button className="icon-btn" type="button" aria-label="New issue" tabIndex={locked ? -1 : 0}>
          <PlusIcon />
        </button>
      </div>

      <nav className="nav">
        <NavLink
          to={go("/app/inbox")}
          active={active === "inbox"}
          icon={<InboxIcon />}
          locked={locked}
        >
          Inbox
          {unread > 0 ? <span className="nav-count">{unread}</span> : null}
        </NavLink>
        <NavLink
          to={go("/app/issues")}
          active={active === "issues"}
          icon={<IssuesIcon />}
          locked={locked}
        >
          My issues
        </NavLink>
      </nav>

      <div className="nav-section">Your teams</div>
      <nav className="nav">
        <NavLink
          to={go("/app/team")}
          active={active === "team"}
          icon={<span className="team-swatch" />}
          locked={locked}
        >
          Product
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <div className="user-chip">
          <PersonById id="sarah" />
          {people.sarah.name}
        </div>
        <button className="icon-btn" type="button" aria-label="Notifications" tabIndex={locked ? -1 : 0}>
          <BellIcon />
        </button>
      </div>
    </aside>
  );
}

function NavLink({
  to,
  active,
  icon,
  children,
  locked,
}: {
  to?: string;
  active: boolean;
  icon: ReactNode;
  children: ReactNode;
  locked?: boolean;
}) {
  const className = `nav-item${active ? " is-active" : ""}`;
  if (!to || locked) {
    return (
      <div className={className} aria-current={active ? "page" : undefined}>
        {icon}
        {children}
      </div>
    );
  }
  return (
    <Link to={to} className={className} aria-current={active ? "page" : undefined}>
      {icon}
      {children}
    </Link>
  );
}
