export type Status = "todo" | "in-progress" | "in-review" | "done";
export type Priority = "urgent" | "high" | "medium" | "low" | "none";

export type Person = {
  id: string;
  name: string;
  initials: string;
  color: string;
  agent?: boolean;
};

export type Label = {
  id: string;
  name: string;
  color: string;
};

export type Changeset = {
  title: { from: string; to: string };
  description: { added: number; removed: number; from: string; to: string };
  priority: { from: Priority; to: Priority };
  labels: { added: Label[]; removed: Label[] };
};

export type ActivityItem = {
  id: string;
  kind: "comment" | "event";
  actorId: string;
  body: string;
  time: string;
};

export type PullRequest = {
  title: string;
  number: number;
  repo: string;
  state: "open" | "merged";
};

export type Issue = {
  id: string;
  title: string;
  description: string;
  status: Status;
  priority: Priority;
  assigneeId: string;
  agentId: string | null;
  team: string;
  project: string;
  labels: Label[];
  created: string;
  updated: string;
  pr: PullRequest | null;
  changeset: Changeset | null;
  activity: ActivityItem[];
};

export type InboxItem = {
  id: string;
  issueId: string;
  actorId: string;
  action: string;
  time: string;
  group: "Today" | "Yesterday";
  unread: boolean;
};

export type AppState = {
  issues: Record<string, Issue>;
  inbox: InboxItem[];
  currentUserId: string;
};

export type NavId = "inbox" | "issues" | "team";
