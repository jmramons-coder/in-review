import { useStore } from "../store";
import {
  PriorityGlyph,
  StatusGlyph,
  statusLabel,
} from "../icons";
import { PersonById } from "./Avatar";
import type { Issue } from "../types";

export function IssueList({
  title,
  issues,
  onOpen,
}: {
  title: string;
  issues: Issue[];
  onOpen: (id: string) => void;
}) {
  return (
    <div className="col col-main">
      <div className="col-head">
        <div className="col-title">{title}</div>
      </div>
      <div className="scroll">
        {issues.map((issue) => (
          <button
            type="button"
            key={issue.id}
            className="issue-row"
            onClick={() => onOpen(issue.id)}
          >
            <PriorityGlyph priority={issue.priority} />
            <span className="issue-id">{issue.id}</span>
            <span className="issue-row-title">{issue.title}</span>
            <span className="issue-row-meta">
              {issue.labels.map((label) => (
                <span
                  key={label.id}
                  className="label-pill"
                  style={{
                    background: `${label.color}22`,
                    color: label.color,
                  }}
                >
                  {label.name}
                </span>
              ))}
              <StatusGlyph status={issue.status} />
              <span className="inbox-time">{statusLabel[issue.status]}</span>
              <PersonById id={issue.assigneeId} />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function useOrderedIssues() {
  const { issues } = useStore();
  return ["LIN-4412", "LIN-4408", "LIN-4394", "LIN-4387"]
    .map((id) => issues[id])
    .filter(Boolean);
}
