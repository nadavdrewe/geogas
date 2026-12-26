"use client";

import Image from "next/image";
import Link from "@/components/site/SiteLink";
import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Expand,
  Printer,
  X,
  Zap,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { panelArt, type Issue } from "@/lib/comics";
import { portrait } from "@/lib/brandAssets";
import s from "./comics.module.css";

function Artwork({ issue, index }: { issue: Issue; index: number }) {
  const { scene, caption, speaker, sound } = issue.panels[index];
  return (
    <span className={s.frame} data-side={speaker?.[1]}>
      <Image
        className={s.plate}
        src={panelArt(issue, index + 1)}
        width={756}
        height={504}
        alt={scene}
        loading="eager"
      />
      {caption && (
        <span className={s.caption} data-at={caption[1]}>
          {caption[0]}
        </span>
      )}
      {sound && (
        <span className={s.sound} data-at={sound[1]}>
          {sound[0]}
        </span>
      )}
      {speaker && (
        <>
          <Image
            className={s.actor}
            data-pose={speaker[0]}
            src={portrait(speaker[0])}
            alt=""
            width={540}
            height={540}
            loading="eager"
          />
          <span className={s.bubble}>
            <span>{speaker[2]}</span>
          </span>
        </>
      )}
    </span>
  );
}

export default function Reader({ issue }: { issue: Issue }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const [current, setCurrent] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const count = issue.panels.length;
  function open(index: number) {
    setZoomed(false);
    setCurrent(index);
    dialog.current?.showModal();
  }
  function move(step: number) {
    setZoomed(false);
    setCurrent((n) => Math.min(count - 1, Math.max(0, n + step)));
  }
  return (
    <>
      <div className={s.toolbar}>
        <Link href="/comics">
          <ArrowLeft size={18} /> All comics
        </Link>
        <button type="button" onClick={() => window.print()}>
          <Printer size={17} /> Print
        </button>
        <button type="button" onClick={() => open(0)}>
          <Expand size={17} /> Panel view
        </button>
      </div>
      <div className={s.strip}>
        <div className={s.mast}>
          <span>
            <Zap size={18} fill="currentColor" aria-hidden /> Everyday Heroes
          </span>
          <h1>{issue.title}</h1>
          <span>Issue {issue.number}</span>
        </div>
        <ol className={s.panels}>
          {issue.panels.map((_, index) => (
            <li key={index}>
              <button type="button" onClick={() => open(index)}>
                <span className="visually-hidden">
                  Expand panel {index + 1}.{" "}
                </span>
                <Artwork index={index} issue={issue} />
              </button>
            </li>
          ))}
        </ol>
        <div className={s.signature}>
          Featuring {issue.hero} <b>The end</b>
        </div>
      </div>
      <dialog
        className={s.dialog}
        ref={dialog}
        aria-label={issue.title}
        onKeyDown={(e) => {
          if (
            zoomed &&
            e.target === e.currentTarget.querySelector("[aria-live]")
          )
            return;
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className={s.stage}>
          <div className={s.dialogTop}>
            <strong>{issue.title}</strong>
            <button
              type="button"
              aria-label={zoomed ? "Zoom out" : "Zoom in"}
              onClick={() => setZoomed(!zoomed)}
            >
              {zoomed ? <ZoomOut /> : <ZoomIn />}
            </button>
            <button
              type="button"
              aria-label="Close panel view"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
          </div>
          <div
            className={s.viewer}
            data-zoom={zoomed || undefined}
            tabIndex={zoomed ? 0 : undefined}
            role="group"
            aria-label={
              zoomed ? "Zoomed panel. Scroll to explore." : "Comic panel"
            }
            aria-live="polite"
            aria-atomic="true"
            onTouchStart={(e) => {
              const t = e.touches[0];
              start.current =
                !zoomed && e.touches.length === 1
                  ? { x: t.clientX, y: t.clientY }
                  : null;
            }}
            onTouchCancel={() => {
              start.current = null;
            }}
            onTouchEnd={(e) => {
              if (!start.current) return;
              const dx = e.changedTouches[0].clientX - start.current.x;
              const dy = e.changedTouches[0].clientY - start.current.y;
              if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5)
                move(dx < 0 ? 1 : -1);
              start.current = null;
            }}
          >
            <span className="visually-hidden">
              Panel {current + 1} of {count}.{" "}
            </span>
            <Artwork issue={issue} index={current} />
          </div>
          <div className={s.controls}>
            <button
              type="button"
              aria-label="Previous panel"
              aria-disabled={current === 0}
              onClick={() => move(-1)}
            >
              <ArrowLeft />
            </button>
            <span>
              Panel {current + 1} of {count}
            </span>
            {current === count - 1 ? (
              <button type="button" onClick={() => dialog.current?.close()}>
                Done
              </button>
            ) : (
              <button
                type="button"
                aria-label="Next panel"
                onClick={() => move(1)}
              >
                <ArrowRight />
              </button>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
