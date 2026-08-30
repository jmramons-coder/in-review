export type Beat = {
  id: string;
  duration: number;
  caption: string;
  selectedIssueId: string | null;
  cursor: string | null;
  highlight: string | null;
  apply?: "select" | "accept" | "send-back" | "undo-all";
  applyAt?: number;
  resetBefore?: boolean;
  hold?: boolean;
  branch?: "accept" | "send-back" | "undo-all";
};

export const DEMO = "LIN-4412";

export const script: Beat[] = [
  {
    id: "inbox",
    duration: 2600,
    caption: "Inbox is how you find the work.",
    selectedIssueId: null,
    cursor: null,
    highlight: null,
  },
  {
    id: "land",
    duration: 2400,
    caption: "Linear commented, same as a teammate.",
    selectedIssueId: null,
    cursor: "inbox-linear",
    highlight: "inbox-linear",
  },
  {
    id: "open",
    duration: 1800,
    caption: "The issue is the object.",
    selectedIssueId: DEMO,
    cursor: "inbox-linear",
    highlight: "inbox-linear",
    apply: "select",
    applyAt: 80,
  },
  {
    id: "delegate",
    duration: 2800,
    caption: "Karri is assignee. Linear is a nested delegate.",
    selectedIssueId: DEMO,
    cursor: "assignee",
    highlight: "assignee",
  },
  {
    id: "changeset",
    duration: 3200,
    caption: "You review it like a colleague.",
    selectedIssueId: DEMO,
    cursor: "changeset",
    highlight: "changeset",
  },
  {
    id: "accept",
    duration: 3000,
    caption: "Accept keeps the new state.",
    selectedIssueId: DEMO,
    cursor: "accept",
    highlight: "accept",
    apply: "accept",
    applyAt: 200,
    branch: "accept",
  },
  {
    id: "send-back",
    duration: 3200,
    caption: "Send back returns it to In Progress.",
    selectedIssueId: DEMO,
    cursor: "send-back",
    highlight: "send-back",
    apply: "send-back",
    applyAt: 240,
    resetBefore: true,
    branch: "send-back",
  },
  {
    id: "undo-all",
    duration: 3200,
    caption: "Undo all restores the previous fields.",
    selectedIssueId: DEMO,
    cursor: "undo-all",
    highlight: "undo-all",
    apply: "undo-all",
    applyAt: 240,
    resetBefore: true,
    branch: "undo-all",
  },
  {
    id: "end",
    duration: 2000,
    caption: "Review the object, not a session.",
    selectedIssueId: DEMO,
    cursor: null,
    highlight: "changeset",
    resetBefore: true,
    hold: true,
  },
];

export function totalDuration(beats: Beat[] = script) {
  return beats.reduce((sum, beat) => sum + (beat.hold ? 0 : beat.duration), 0);
}

export function branchIndex(branch: "accept" | "send-back" | "undo-all") {
  return script.findIndex((beat) => beat.branch === branch);
}
