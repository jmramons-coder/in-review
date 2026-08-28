import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { people } from "../data";
import {
  ChevronLeftIcon,
  DotsIcon,
  GitHubIcon,
  LinkIcon,
  StatusGlyph,
  statusLabel,
} from "../icons";
import { useStore } from "../store";
import type { Issue } from "../types";
import { PersonById } from "./Avatar";
import { Changeset } from "./Changeset";

export function IssueView({
  issue,
  highlight,
  locked,
  backTo,
}: {
  issue: Issue;
  highlight?: string | null;
  locked?: boolean;
  backTo?: string;
}) {
  const navigate = useNavigate();
  const { comment } = useStore();
  const [tab, setTab] = useState<"activity" | "links">("activity");
  const [draft, setDraft] = useState("");

  function onComment(event: FormEvent) {
    event.preventDefault();
    if (locked) return;
    comment(issue.id, draft);
    setDraft("");
  }

  return (
    <div className="col col-main">
      <div className="issue">
        <div className="issue-bar">
          {backTo ? (
            <button
              type="button"
              className="icon-btn"
              aria-label="Back"
              onClick={() => navigate(backTo)}
            >
              <ChevronLeftIcon />
            </button>
          ) : null}
          <span className="issue-id-link">{issue.id}</span>
          <button type="button" className="icon-btn" aria-label="Copy link" tabIndex={locked ? -1 : 0}>
            <LinkIcon />
          </button>
          <button type="button" className="icon-btn" aria-label="More" tabIndex={locked ? -1 : 0}>
            <DotsIcon />
          </button>
        </div>

        <div className="issue-body scroll">
          <h1 className="issue-title">{issue.title}</h1>
          <div
            className={`issue-status-row${highlight === "status" ? " is-play-target" : ""}`}
            data-play="status"
          >
            <span
              className={`status-chip${issue.status === "in-review" ? " is-review" : ""}${
                issue.status === "in-progress" ? " is-progress" : ""
              }`}
            >
              <StatusGlyph status={issue.status} />
              {statusLabel[issue.status]}
            </span>
          </div>

          <Changeset issue={issue} highlight={highlight} locked={locked} />
          <Description text={issue.description} />

          <div className="tabs">
            <button
              type="button"
              className={`tab${tab === "activity" ? " is-active" : ""}`}
              onClick={() => setTab("activity")}
            >
              Activity
            </button>
            <button
              type="button"
              className={`tab${tab === "links" ? " is-active" : ""}`}
              onClick={() => setTab("links")}
            >
              Links{issue.pr ? " (1)" : ""}
            </button>
          </div>

          {tab === "activity" ? (
            <>
              <div className="activity">
                {issue.activity.map((item) => {
                  const actor = people[item.actorId];
                  if (item.kind === "event") {
                    return (
                      <div
                        key={item.id}
                        className={`event${highlight === "activity" ? " is-play-target" : ""}`}
                        data-play={highlight === "activity" ? "activity" : undefined}
                      >
                        <PersonById id={item.actorId} />
                        {item.body}
                        <span className="comment-time">{item.time}</span>
                      </div>
                    );
                  }
                  return (
                    <div className="comment" key={item.id}>
                      <PersonById id={item.actorId} large />
                      <div>
                        <div className="comment-head">
                          <span className="comment-name">{actor.name}</span>
                          <span className="comment-time">{item.time}</span>
                        </div>
                        <div className="comment-body">{item.body}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <form className="composer" onSubmit={onComment}>
                <PersonById id="sarah" large />
                <div className="composer-box">
                  <textarea
                    placeholder="Leave a comment..."
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    rows={2}
                    disabled={locked}
                  />
                  <div className="composer-foot">
                    <button className="btn" type="submit" disabled={locked || !draft.trim()}>
                      Comment
                    </button>
                  </div>
                </div>
              </form>
            </>
          ) : (
            <Links issue={issue} />
          )}
        </div>
      </div>
    </div>
  );
}

function Description({ text }: { text: string }) {
  const blocks = text.split("\n\n");
  return (
    <div className="desc">
      {blocks.map((block, i) => {
        const lines = block.split("\n");
        const heading = lines[0];
        if (heading === "Problem" || heading === "Expected" || heading === "Files") {
          return (
            <div key={i}>
              <div className="desc-h">{heading}</div>
              {heading === "Files" ? (
                <div className="desc-files">
                  {lines.slice(1).map((file) => (
                    <code key={file} className="desc-code">
                      {file}
                    </code>
                  ))}
                </div>
              ) : (
                <p>{lines.slice(1).join(" ")}</p>
              )}
            </div>
          );
        }
        return <p key={i}>{block}</p>;
      })}
    </div>
  );
}

function Links({ issue }: { issue: Issue }) {
  if (!issue.pr) {
    return <div className="comment-time">No links</div>;
  }
  return (
    <div className="pr-row">
      <GitHubIcon />
      <div>
        <div>{issue.pr.title}</div>
        <div>
          {issue.pr.repo}#{issue.pr.number}{" "}
          <span className={issue.pr.state === "open" ? "pr-open" : "pr-merged"}>
            {issue.pr.state === "open" ? "Open" : "Merged"}
          </span>
        </div>
      </div>
    </div>
  );
}
