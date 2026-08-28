import { useStore } from "../store";
import {
  PriorityGlyph,
  priorityLabel,
} from "../icons";
import type { Issue } from "../types";

export function Changeset({
  issue,
  highlight,
  locked,
}: {
  issue: Issue;
  highlight?: string | null;
  locked?: boolean;
}) {
  const { accept, sendBack, undoAll } = useStore();
  const change = issue.changeset;
  if (!change) return null;

  return (
    <section
      className={`changeset${highlight === "changeset" ? " is-play-target is-enter" : ""}`}
      data-play="changeset"
    >
      <header className="changeset-head">
        <LinearDiamond />
        Changes · Linear · 4m ago
      </header>

      <div className="changeset-fields">
        <div className="change-row">
          <div className="change-label">Title</div>
          <div>
            <div className="change-from">{change.title.from}</div>
            <div className="change-to">{change.title.to}</div>
          </div>
        </div>
        <div className="change-row">
          <div className="change-label">Description</div>
          <div className="change-lines">
            <span className="add">+{change.description.added}</span>
            {" "}
            <span className="del">−{change.description.removed}</span>
            {" "}
            lines
          </div>
        </div>
        <div className="change-row">
          <div className="change-label">Priority</div>
          <div className="change-priority">
            <PriorityGlyph priority={change.priority.from} /> {priorityLabel[change.priority.from]}
            <span> → </span>
            <PriorityGlyph priority={change.priority.to} /> {priorityLabel[change.priority.to]}
          </div>
        </div>
        <div className="change-row">
          <div className="change-label">Label</div>
          <div>
            {change.labels.added.map((label) => (
              <span key={label.id} className="label-pill is-added">
                {label.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="changeset-actions">
        <button
          type="button"
          className={`btn btn-accept${highlight === "accept" ? " is-play-target" : ""}`}
          data-play="accept"
          onClick={() => !locked && accept(issue.id)}
        >
          Accept
        </button>
        <button
          type="button"
          className={`btn${highlight === "send-back" ? " is-play-target" : ""}`}
          data-play="send-back"
          onClick={() => !locked && sendBack(issue.id)}
        >
          Send back
        </button>
        <button
          type="button"
          className={`btn${highlight === "undo-all" ? " is-play-target" : ""}`}
          data-play="undo-all"
          onClick={() => !locked && undoAll(issue.id)}
        >
          Undo all
        </button>
      </div>
    </section>
  );
}

function LinearDiamond() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M8 1.4 14.6 8 8 14.6 1.4 8 8 1.4Z" fill="#5E6AD2" />
    </svg>
  );
}
