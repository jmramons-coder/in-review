import { Navigate, Route, Routes, useNavigate, useParams } from "react-router-dom";
import { CURRENT_USER, DEMO_ISSUE } from "../data";
import { useStore } from "../store";
import { InboxList } from "./Inbox";
import { IssueList, useOrderedIssues } from "./IssueList";
import { IssueView } from "./IssueView";
import { Properties } from "./Properties";
import { Sidebar } from "./Sidebar";

export function Sandbox() {
  const { inbox } = useStore();
  const unread = inbox.filter((item) => item.unread).length;

  return (
    <div className="shell">
      <Routes>
        <Route path="/" element={<Navigate to="inbox" replace />} />
        <Route
          path="inbox"
          element={<InboxPage unread={unread} />}
        />
        <Route
          path="inbox/:issueId"
          element={<InboxPage unread={unread} />}
        />
        <Route
          path="issues"
          element={<ListPage nav="issues" unread={unread} />}
        />
        <Route
          path="team"
          element={<ListPage nav="team" unread={unread} />}
        />
        <Route
          path="issue/:issueId"
          element={<IssuePage unread={unread} />}
        />
      </Routes>
    </div>
  );
}

function InboxPage({ unread }: { unread: number }) {
  const { issueId } = useParams();
  const navigate = useNavigate();
  const { issues, markRead } = useStore();
  const selectedId = issueId ?? null;
  const issue = selectedId ? issues[selectedId] : null;

  return (
    <>
      <Sidebar active="inbox" unread={unread} />
      <InboxList
        selectedId={selectedId}
        onSelect={(id) => {
          markRead(id);
          navigate(`/app/inbox/${id}`);
        }}
      />
      {issue ? (
        <div className="issue-pane">
          <IssueView issue={issue} />
          <Properties issue={issue} />
        </div>
      ) : (
        <div className="empty-col" />
      )}
    </>
  );
}

function ListPage({
  nav,
  unread,
}: {
  nav: "issues" | "team";
  unread: number;
}) {
  const navigate = useNavigate();
  const all = useOrderedIssues();
  const { currentUserId } = useStore();
  const issues =
    nav === "issues"
      ? all.filter(
          (issue) =>
            issue.assigneeId === currentUserId ||
            issue.assigneeId === CURRENT_USER ||
            issue.id === DEMO_ISSUE,
        )
      : all;

  return (
    <>
      <Sidebar active={nav} unread={unread} />
      <IssueList
        title={nav === "issues" ? "My issues" : "Product"}
        issues={issues}
        onOpen={(id) => navigate(`/app/issue/${id}`)}
      />
    </>
  );
}

function IssuePage({ unread }: { unread: number }) {
  const { issueId } = useParams();
  const { issues } = useStore();
  const issue = issueId ? issues[issueId] : undefined;
  if (!issue) return <Navigate to="/app/inbox" replace />;

  return (
    <>
      <Sidebar active="inbox" unread={unread} />
      <div className="issue-pane">
        <IssueView issue={issue} backTo="/app/issues" />
        <Properties issue={issue} />
      </div>
    </>
  );
}
