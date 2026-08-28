import {
  createContext,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import { createSeed, people } from "./data";
import type { ActivityItem, AppState, Issue, Label, Priority } from "./types";

let seq = 10;

function nid(prefix: string) {
  seq += 1;
  return `${prefix}-${seq}`;
}

type Action =
  | { type: "reset" }
  | { type: "accept"; issueId: string }
  | { type: "sendBack"; issueId: string }
  | { type: "undoAll"; issueId: string }
  | { type: "comment"; issueId: string; body: string }
  | { type: "read"; issueId: string };

function patchIssue(
  state: AppState,
  issueId: string,
  patch: (issue: Issue) => Issue,
): AppState {
  const issue = state.issues[issueId];
  if (!issue) return state;
  return {
    ...state,
    issues: { ...state.issues, [issueId]: patch(issue) },
  };
}

function prependActivity(issue: Issue, item: ActivityItem): Issue {
  return { ...issue, activity: [item, ...issue.activity] };
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "reset":
      seq = 10;
      return createSeed();

    case "read":
      return {
        ...state,
        inbox: state.inbox.map((item) =>
          item.issueId === action.issueId ? { ...item, unread: false } : item,
        ),
      };

    case "comment": {
      if (!action.body.trim()) return state;
      return patchIssue(state, action.issueId, (issue) =>
        prependActivity(issue, {
          id: nid("act"),
          kind: "comment",
          actorId: state.currentUserId,
          body: action.body.trim(),
          time: "just now",
        }),
      );
    }

    case "accept":
      return patchIssue(state, action.issueId, (issue) => {
        if (!issue.changeset) return issue;
        return prependActivity(
          { ...issue, changeset: null, updated: "just now" },
          {
            id: nid("act"),
            kind: "event",
            actorId: state.currentUserId,
            body: `${people[state.currentUserId].name} accepted Linear's changes`,
            time: "just now",
          },
        );
      });

    case "sendBack":
      return patchIssue(state, action.issueId, (issue) => {
        if (!issue.changeset) return issue;
        const comment: ActivityItem = {
          id: nid("act"),
          kind: "comment",
          actorId: state.currentUserId,
          body: "Sending this back.",
          time: "just now",
        };
        const event: ActivityItem = {
          id: nid("evt"),
          kind: "event",
          actorId: state.currentUserId,
          body: `${people[state.currentUserId].name} changed status to In Progress`,
          time: "just now",
        };
        return {
          ...issue,
          changeset: null,
          status: "in-progress",
          updated: "just now",
          activity: [comment, event, ...issue.activity],
        };
      });

    case "undoAll":
      return patchIssue(state, action.issueId, (issue) => {
        const change = issue.changeset;
        if (!change) return issue;
        const labels: Label[] = issue.labels.filter(
          (label) => !change.labels.added.some((added) => added.id === label.id),
        );
        for (const removed of change.labels.removed) {
          if (!labels.some((label) => label.id === removed.id)) {
            labels.push(removed);
          }
        }
        const next: Issue = {
          ...issue,
          title: change.title.from,
          description: change.description.from,
          priority: change.priority.from as Priority,
          labels,
          changeset: null,
          updated: "just now",
        };
        return prependActivity(next, {
          id: nid("act"),
          kind: "event",
          actorId: state.currentUserId,
          body: `${people[state.currentUserId].name} undid Linear's changes`,
          time: "just now",
        });
      });

    default:
      return state;
  }
}

type Store = AppState & {
  accept: (issueId: string) => void;
  sendBack: (issueId: string) => void;
  undoAll: (issueId: string) => void;
  comment: (issueId: string, body: string) => void;
  markRead: (issueId: string) => void;
  reset: () => void;
};

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, createSeed);
  const store = useMemo<Store>(
    () => ({
      ...state,
      accept: (issueId) => dispatch({ type: "accept", issueId }),
      sendBack: (issueId) => dispatch({ type: "sendBack", issueId }),
      undoAll: (issueId) => dispatch({ type: "undoAll", issueId }),
      comment: (issueId, body) => dispatch({ type: "comment", issueId, body }),
      markRead: (issueId) => dispatch({ type: "read", issueId }),
      reset: () => dispatch({ type: "reset" }),
    }),
    [state],
  );
  return (
    <StoreContext.Provider value={store}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error("StoreProvider missing");
  return value;
}
