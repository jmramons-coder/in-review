import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { DEMO_ISSUE } from "../data";
import {
  PauseIcon,
  PlayIcon,
} from "../icons";
import { useStore } from "../store";
import { InboxList } from "../components/Inbox";
import { IssueView } from "../components/IssueView";
import { Properties } from "../components/Properties";
import { Sidebar } from "../components/Sidebar";
import { branchIndex, script, totalDuration } from "./script";

type Cursor = { x: number; y: number; visible: boolean };

export function Play() {
  const store = useStore();
  const navigate = useNavigate();
  const [playing, setPlaying] = useState(true);
  const [beatIndex, setBeatIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [clicking, setClicking] = useState(false);
  const [cursor, setCursor] = useState<Cursor>({
    x: 48,
    y: 120,
    visible: false,
  });
  const elapsedRef = useRef(0);
  const appliedRef = useRef<string | null>(null);

  const beat = script[beatIndex] ?? script[script.length - 1];
  const selectedId = beat.selectedIssueId;
  const issue = selectedId ? store.issues[selectedId] : null;
  const unread = store.inbox.filter((item) => item.unread).length;
  const hasChangeset = Boolean(issue?.changeset);

  const progress = useMemo(() => {
    const done = script
      .slice(0, beatIndex)
      .reduce((sum, item) => sum + (item.hold ? 0 : item.duration), 0);
    const current = beat.hold ? 0 : elapsed;
    const total = totalDuration();
    return Math.min(1, (done + current) / total);
  }, [beat.hold, beatIndex, elapsed]);

  function openSandbox() {
    navigate(`/app/inbox/${DEMO_ISSUE}`);
  }

  function replay(branch: "accept" | "send-back" | "undo-all") {
    store.reset();
    elapsedRef.current = 0;
    setElapsed(0);
    setClicking(false);
    appliedRef.current = null;
    setBeatIndex(branchIndex(branch));
    setPlaying(true);
  }

  function restart() {
    store.reset();
    elapsedRef.current = 0;
    setElapsed(0);
    setClicking(false);
    appliedRef.current = null;
    setBeatIndex(0);
    setPlaying(true);
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        openSandbox();
        return;
      }
      if (event.key === " " || event.code === "Space") {
        event.preventDefault();
        if (beat.hold) {
          restart();
          return;
        }
        setPlaying((value) => !value);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [beat.hold]);

  useLayoutEffect(() => {
    if (beat.resetBefore) store.reset();
    appliedRef.current = null;
    setClicking(false);
  }, [beatIndex]);

  useLayoutEffect(() => {
    if (!beat.cursor) {
      setCursor((current) => ({ ...current, visible: false }));
      return;
    }
    const frame = requestAnimationFrame(() => {
      const el = document.querySelector(`[data-play="${beat.cursor}"]`);
      if (!(el instanceof HTMLElement)) return;
      const rect = el.getBoundingClientRect();
      setCursor({
        x: rect.left + Math.min(rect.width - 12, Math.max(18, rect.width * 0.7)),
        y: rect.top + rect.height / 2,
        visible: true,
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [beat.cursor, beatIndex, hasChangeset, selectedId, issue?.status]);

  useEffect(() => {
    if (!playing) return;
    if (beat.hold) {
      setPlaying(false);
      return;
    }
    let last = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const delta = Math.min(48, Math.max(0, now - last));
      last = now;
      const next = elapsedRef.current + delta;
      elapsedRef.current = next;
      setElapsed(next);
      if (next >= beat.duration) {
        elapsedRef.current = 0;
        setElapsed(0);
        setBeatIndex((index) => Math.min(index + 1, script.length - 1));
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, beatIndex, beat.duration, beat.hold]);

  useEffect(() => {
    if (!playing || !beat.apply) return;
    const applyAt = beat.applyAt ?? 0;
    const wait = Math.max(0, applyAt - elapsedRef.current);
    const timeout = window.setTimeout(() => {
      const key = `${beat.id}-apply`;
      if (appliedRef.current === key) return;
      appliedRef.current = key;
      setClicking(true);
      if (beat.apply === "select") store.markRead(DEMO_ISSUE);
      if (beat.apply === "accept") store.accept(DEMO_ISSUE);
      if (beat.apply === "send-back") store.sendBack(DEMO_ISSUE);
      if (beat.apply === "undo-all") store.undoAll(DEMO_ISSUE);
      window.setTimeout(() => setClicking(false), 120);
    }, wait);
    return () => window.clearTimeout(timeout);
  }, [playing, beatIndex]);

  return (
    <div className="play-root">
      <div className="play-progress" aria-hidden>
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
      <div className={`play-stage${playing ? " is-playing" : ""}`}>
        <div className="shell">
          <Sidebar active="inbox" unread={unread} locked />
          <InboxList selectedId={selectedId} highlight={beat.highlight} />
          {issue ? (
            <div className="issue-pane">
              <IssueView issue={issue} highlight={beat.highlight} locked />
              <Properties issue={issue} highlight={beat.highlight} />
            </div>
          ) : (
            <div className="empty-col" />
          )}
        </div>
      </div>
      <div className="play-bar">
        <div className="play-caption">{beat.caption}</div>
        <div className="play-branches">
          <BranchButton
            label="Accept"
            active={beat.branch === "accept"}
            onClick={() => replay("accept")}
          />
          <BranchButton
            label="Send back"
            active={beat.branch === "send-back"}
            onClick={() => replay("send-back")}
          />
          <BranchButton
            label="Undo all"
            active={beat.branch === "undo-all"}
            onClick={() => replay("undo-all")}
          />
        </div>
        <div className="play-controls">
          <span className="play-hint">Space pause · Esc sandbox</span>
          <button
            type="button"
            className="icon-btn"
            aria-label={playing ? "Pause" : "Play"}
            onClick={() => (beat.hold ? restart() : setPlaying((value) => !value))}
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
          </button>
          <button type="button" className="sandbox-link" onClick={openSandbox}>
            Open sandbox
          </button>
        </div>
      </div>
      <div
        className={`play-cursor${cursor.visible ? "" : " is-hidden"}${
          clicking ? " is-click" : ""
        }`}
        style={{ left: cursor.x, top: cursor.y }}
      />
    </div>
  );
}

function BranchButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={`play-branch${active ? " is-on" : ""}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}