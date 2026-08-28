import type { AppState, Issue, Label, Person } from "./types";

export const people: Record<string, Person> = {
  sarah: { id: "sarah", name: "Sarah Chen", initials: "SC", color: "#5B8DEF" },
  karri: { id: "karri", name: "Karri", initials: "KS", color: "#E07A5F" },
  tom: { id: "tom", name: "Tom Moor", initials: "TM", color: "#4CB782" },
  linear: {
    id: "linear",
    name: "Linear",
    initials: "L",
    color: "#5E6AD2",
    agent: true,
  },
};

export const CURRENT_USER = "sarah";
export const DEMO_ISSUE = "LIN-4412";

export const bug: Label = { id: "bug", name: "Bug", color: "#EB5757" };
export const search: Label = { id: "search", name: "search", color: "#5B8DEF" };

const lin4412Description = `Problem
Search results include archived projects even when the includeArchived toggle is off. The flag is read in the UI but not forwarded to issueSearch.

Expected
Toggling includeArchived off excludes archived projects from results. The same flag is already respected in project search.

Files
packages/shared/src/issueSearch.ts
packages/web/src/filters/archived.ts`;

const lin4412PreviousDescription = `Search is returning archived projects. Need to check how includeArchived is forwarded into issueSearch.`;

function issue4412(): Issue {
  return {
    id: "LIN-4412",
    title: "Search includes archived projects when toggle is on",
    description: lin4412Description,
    status: "in-review",
    priority: "high",
    assigneeId: "karri",
    agentId: "linear",
    team: "Product",
    project: "Product",
    labels: [bug],
    created: "Aug 22",
    updated: "4m",
    pr: {
      title: "Respect includeArchived toggle in issueSearch.ts",
      number: 2156,
      repo: "linear/linear",
      state: "open",
    },
    changeset: {
      title: {
        from: "Archived issues appear in search results",
        to: "Search includes archived projects when toggle is on",
      },
      description: {
        added: 12,
        removed: 8,
        from: lin4412PreviousDescription,
        to: lin4412Description,
      },
      priority: { from: "medium", to: "high" },
      labels: { added: [bug], removed: [] },
    },
    activity: [
      {
        id: "a1",
        kind: "comment",
        actorId: "linear",
        body: "Ready for a look.",
        time: "4m",
      },
    ],
  };
}

function seedIssues(): Record<string, Issue> {
  return {
    "LIN-4412": issue4412(),
    "LIN-4408": {
      id: "LIN-4408",
      title: "Keyboard shortcut for cycle navigation conflicts with browser",
      description:
        "Cmd+Shift+N opens a new window in Chrome instead of moving to the next cycle. Rebind or capture the event before the browser handles it.",
      status: "in-progress",
      priority: "medium",
      assigneeId: "sarah",
      agentId: null,
      team: "Product",
      project: "Product",
      labels: [],
      created: "Aug 21",
      updated: "2h",
      pr: null,
      changeset: null,
      activity: [
        {
          id: "b1",
          kind: "comment",
          actorId: "tom",
          body: "Reproduced on Chrome 128. Safari is fine.",
          time: "2h",
        },
      ],
    },
    "LIN-4394": {
      id: "LIN-4394",
      title: "Empty state for project view is missing filters",
      description:
        "When a project has no issues matching the current filter, the empty state doesn't explain which filters are applied or how to clear them.",
      status: "todo",
      priority: "low",
      assigneeId: "sarah",
      agentId: null,
      team: "Product",
      project: "Product",
      labels: [],
      created: "Aug 19",
      updated: "1d",
      pr: null,
      changeset: null,
      activity: [
        {
          id: "c1",
          kind: "event",
          actorId: "karri",
          body: "Karri assigned you",
          time: "1d",
        },
      ],
    },
    "LIN-4387": {
      id: "LIN-4387",
      title: "Notifications fire twice after reconnect",
      description:
        "After a websocket reconnect, existing notifications are delivered again. Inbox unread count jumps, then settles on refresh.",
      status: "done",
      priority: "high",
      assigneeId: "tom",
      agentId: null,
      team: "Product",
      project: "Product",
      labels: [bug],
      created: "Aug 14",
      updated: "1d",
      pr: {
        title: "Dedupe notification replay on reconnect",
        number: 2091,
        repo: "linear/linear",
        state: "merged",
      },
      changeset: null,
      activity: [
        {
          id: "d1",
          kind: "comment",
          actorId: "tom",
          body: "Merged. Watching Sentry for a day.",
          time: "1d",
        },
      ],
    },
  };
}

export function createSeed(): AppState {
  return {
    currentUserId: CURRENT_USER,
    issues: seedIssues(),
    inbox: [
      {
        id: "in-1",
        issueId: "LIN-4412",
        actorId: "linear",
        action: "commented",
        time: "4m",
        group: "Today",
        unread: true,
      },
      {
        id: "in-2",
        issueId: "LIN-4408",
        actorId: "tom",
        action: "commented",
        time: "2h",
        group: "Today",
        unread: true,
      },
      {
        id: "in-3",
        issueId: "LIN-4394",
        actorId: "karri",
        action: "assigned you",
        time: "1d",
        group: "Yesterday",
        unread: false,
      },
      {
        id: "in-4",
        issueId: "LIN-4387",
        actorId: "tom",
        action: "commented",
        time: "1d",
        group: "Yesterday",
        unread: false,
      },
    ],
  };
}

export const issueOrder = ["LIN-4412", "LIN-4408", "LIN-4394", "LIN-4387"];
