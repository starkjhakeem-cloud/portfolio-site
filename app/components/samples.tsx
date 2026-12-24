"use client";
import { useState } from "react";

const modes = ["Daily Brief", "Tasks", "Ask ORIS"];
export function OrisSample() {
  const [mode, setMode] = useState(0);
  return (
    <>
      <div className="handset">
        <div className="phone-top">
          9:41 <i /> <span>•••</span>
        </div>
        <div className="phone-logo">◔ &nbsp; O R I S</div>
        <p>Monday, 9 March</p>
        <strong>Good morning.</strong>
        <div className="planet" />
        <div className="sample-panel" aria-live="polite">
          <b>{modes[mode]}</b>
          {mode === 0 ? (
            <>
              <span>☀ &nbsp; 62°F &nbsp; Clear</span>
              <small>Portland &nbsp; · &nbsp; H 68° &nbsp; L 51°</small>
            </>
          ) : mode === 1 ? (
            <>
              <span>○ &nbsp; Review the prototype</span>
              <small>○ &nbsp; Take a walk at noon</small>
            </>
          ) : (
            <>
              <span>What’s up next?</span>
              <small>Prototype review at 10 AM.</small>
            </>
          )}
        </div>
      </div>
      <div
        className="sample-switch"
        role="group"
        aria-label="Preview ORIS with example content"
      >
        {modes.map((name, i) => (
          <button
            type="button"
            key={name}
            aria-pressed={i === mode}
            onClick={() => setMode(i)}
          >
            {name}
          </button>
        ))}
      </div>
    </>
  );
}
export function BookSample() {
  const [page, setPage] = useState(82);
  const percent = Math.round((page / 128) * 100);
  return (
    <div className="reader-example">
      <div className="book-face">
        <div>
          The Art
          <br />
          of War
        </div>
        <small>SUN TZU</small>
      </div>
      <div>
        <small>Continue reading</small>
        <h4>The Art of War</h4>Sun Tzu
        <label>
          Page {page} of 128 · {percent}%
          <input
            type="range"
            value={page}
            min="0"
            max="128"
            onChange={(e) => setPage(e.target.valueAsNumber)}
            aria-label="Reading progress in pages"
          />
        </label>
      </div>
    </div>
  );
}
