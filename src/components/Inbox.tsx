import { PersonById } from "./Avatar";
import { StatusGlyph, statusLabel } from "../icons";
import { people } from "../data";
import { useStore } from "../store";
import type { InboxItem, Issue } from "../types";

export function InboxList({
  selectedId,
  highlight,
  onSelect,
}: {
  selectedId: string | null;
  highlight?: string | null;
  onSelect?: (issueId: string) => void;
}) {
  const { inbox, issues } = useStore();
  const groups = ["Today", "Yesterday"] as const;

  return (
    <div className={`col col-inbox${selectedId ? "" : " is-wide"}`}>
      <div className="col-head">
        <div className="col-title">Inbox</div>
      </div>
      <div className="scroll">
        {groups.map((group) => {
          const rows = inbox.filter((item) => item.group === group);
          if (rows.length === 0) return null;
          return (
            <section key={group}>
              <div className="group-label">{group}</div>
              {rows.map((item) => (
                <InboxRow
                  key={item.id}
                  item={item}
                  issue={issues[item.issueId]}
                  selected={selectedId === item.issueId}
                  highlight={highlight}
                  onSelect={onSelect}
                />
              ))}
            </section>
          );
        })}
      </div>
    </div>
  );
}

function InboxRow({
  item,
  issue,
  selected,
  highlight,
  onSelect,
}: {
  item: InboxItem;
  issue: Issue;
  selected: boolean;
  highlight?: string | null;
  onSelect?: (issueId: string) => void;
}) {
  const actor = people[item.actorId];
  const playId = item.actorId === "linear" ? "inbox-linear" : undefined;
  const className = [
    "inbox-row",
    selected ? "is-selected" : "",
    item.unread ? "is-unread" : "",
    highlight === playId ? "is-play-target" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={className}
      data-play={playId}
      onClick={() => onSelect?.(item.issueId)}
      role={onSelect ? "button" : undefined}
    >
      <div className="inbox-mark">
        <PersonById id={item.actorId} />
      </div>
      <div className="inbox-actor">
        {actor.name} {item.action}
      </div>
      <div className="inbox-time">{item.time}</div>
      <div className="inbox-issue">
        <span className="inbox-title">{issue.title}</span>
        <span
          className={`status-chip${issue.status === "in-review" ? " is-review" : ""}${
            issue.status === "in-progress" ? " is-progress" : ""
          }`}
        >
          <StatusGlyph status={issue.status} size={12} />
          {statusLabel[issue.status]}
        </span>
      </div>
    </div>
  );
}
