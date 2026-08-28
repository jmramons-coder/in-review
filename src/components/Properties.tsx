import { people } from "../data";
import {
  GearIcon,
  GitHubIcon,
  PriorityGlyph,
  StatusGlyph,
  priorityLabel,
  statusLabel,
} from "../icons";
import type { Issue } from "../types";
import { PersonById } from "./Avatar";

export function Properties({
  issue,
  highlight,
}: {
  issue: Issue;
  highlight?: string | null;
}) {
  const assignee = people[issue.assigneeId];
  const agent = issue.agentId ? people[issue.agentId] : null;

  return (
    <aside className="col col-props">
      <div className="props">
        <div className="props-head">Properties</div>

        <div
          className={`prop${highlight === "status" ? " is-play-target" : ""}`}
        >
          <div className="prop-key">Status</div>
          <div
            className={`prop-val${issue.status === "in-review" ? " is-review" : ""}`}
          >
            <StatusGlyph status={issue.status} />
            {statusLabel[issue.status]}
          </div>
        </div>

        <div className="prop">
          <div className="prop-key">Priority</div>
          <div className={`prop-val${issue.priority === "high" ? " is-high" : ""}`}>
            <PriorityGlyph priority={issue.priority} />
            {priorityLabel[issue.priority]}
          </div>
        </div>

        <div
          className={`assignee-block${highlight === "assignee" ? " is-play-target" : ""}`}
          data-play="assignee"
        >
          <div className="prop">
            <div className="prop-key">Assignee</div>
            <div className="prop-val">
              <PersonById id={assignee.id} />
              {assignee.name}
            </div>
          </div>
          {agent ? (
            <div className="prop agent-row" data-play="agent">
              <span className="l-join" />
              <div className="prop-key">Agent</div>
              <div className="prop-val">
                <PersonById id={agent.id} />
                {agent.name}
              </div>
            </div>
          ) : null}
        </div>

        <div className="prop">
          <div className="prop-key">Labels</div>
          <div className="prop-val">
            {issue.labels.length === 0 ? (
              <span style={{ color: "var(--text-4)" }}>Add label</span>
            ) : (
              issue.labels.map((label) => (
                <span
                  key={label.id}
                  className="label-pill"
                  style={{ background: `${label.color}22`, color: label.color }}
                >
                  {label.name}
                </span>
              ))
            )}
          </div>
        </div>

        <div className="prop-div" />

        {issue.pr ? (
          <>
            <div className="props-head" style={{ marginTop: 4 }}>
              Diffs
            </div>
            <div className="diffs-card">
              <div className="diffs-title">{issue.pr.title}</div>
              <div className="diffs-meta">
                <GitHubIcon size={14} />
                #{issue.pr.number}
                <span className={issue.pr.state === "open" ? "pr-open" : "pr-merged"}>
                  {issue.pr.state === "open" ? "Open" : "Merged"}
                </span>
              </div>
            </div>
          </>
        ) : null}

        <div className="prop-div" />

        <div className="prop">
          <div className="prop-key">Project</div>
          <div className="prop-val">{issue.project}</div>
        </div>
        <div className="prop">
          <div className="prop-key">Team</div>
          <div className="prop-val">
            <span className="team-swatch" />
            {issue.team}
          </div>
        </div>
        <div className="prop">
          <div className="prop-key">Created</div>
          <div className="prop-val" style={{ color: "var(--text-3)" }}>
            {issue.created}
          </div>
        </div>
        <div className="prop">
          <div className="prop-key">Updated</div>
          <div className="prop-val" style={{ color: "var(--text-3)" }}>
            {issue.updated}
          </div>
        </div>

        <button type="button" className="props-foot">
          <GearIcon size={14} />
          Customize
        </button>
      </div>
    </aside>
  );
}
