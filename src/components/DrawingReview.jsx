"use client";
import { useState } from "react";
import "./drawing-review.css";

// Illustrative results card: a drawing sheet with the consultant's comments pinned on it.
// Select a pin to see the comment and what happened to it; approve or reject applied fixes.
// The four figures at the top come from a real results screen. The comments themselves are examples.
const FIGURES = [
  ["9", "Comments found"],
  ["4", "Edits applied"],
  ["20", "Checklist items"],
  ["57 s", "Processing time"],
];

const COMMENTS = [
  { id: 1, x: 17, y: 25, kind: "applied", comment: "Use the legend symbol for the door contact.", did: "Swapped the symbol on the vector drawing.", before: "Generic contact symbol", after: "Legend door contact symbol" },
  { id: 2, x: 35, y: 63, kind: "applied", comment: "Cable size should read 2 × 1.5 mm².", did: "Replaced the text, keeping the original font and size.", before: "2 × 1.0 mm²", after: "2 × 1.5 mm²" },
  { id: 3, x: 52, y: 29, kind: "applied", comment: "Add a table of cable types and quantities.", did: "Added a calculated table in the empty area of the sheet.", before: "No cable table", after: "Cable types and quantities table" },
  { id: 4, x: 71, y: 71, kind: "applied", comment: "Tag number is wrong. It should be DC-041.", did: "Replaced the tag text at the marked spot.", before: "DC-014", after: "DC-041" },
  { id: 5, x: 82, y: 27, kind: "checklist", comment: "Confirm the mounting height of the card reader.", need: "The drawing does not state a height. Your engineer supplies it instead of the system guessing." },
  { id: 6, x: 25, y: 81, kind: "checklist", comment: "Check the fire alarm interface with the consultant.", need: "This depends on a decision outside the drawing, so it goes to the engineer." },
  { id: 7, x: 62, y: 51, kind: "checklist", comment: "Confirm the door hardware set.", need: "The hardware schedule is not on this sheet. Your engineer confirms it." },
  { id: 8, x: 44, y: 83, kind: "checklist", comment: "Provide the controller make and model.", need: "A product choice, not a drawing fix. Added to the engineer checklist." },
  { id: 9, x: 89, y: 61, kind: "checklist", comment: "Confirm the panel location.", need: "Needs a site decision. Added to the engineer checklist." },
];

const LABEL = { applied: "Applied on the drawing", checklist: "On the engineer checklist" };

export default function DrawingReview() {
  const [sel, setSel] = useState(3);
  const [decision, setDecision] = useState({}); // id -> "approved" | "rejected"
  const c = COMMENTS.find((x) => x.id === sel);
  const d = decision[c.id];

  return (
    <figure className="dr">
      <dl className="dr-figures">
        {FIGURES.map(([v, l]) => (
          <div key={l}>
            <dd>{v}</dd>
            <dt>{l}</dt>
          </div>
        ))}
      </dl>

      <div className="dr-body">
        <div className="dr-sheet" role="group" aria-label="Illustrative drawing sheet with nine consultant comments. Select a comment to see it.">
          <svg viewBox="0 0 600 360" className="dr-plan" aria-hidden="true" focusable="false">
            <rect x="12" y="12" width="576" height="336" fill="none" stroke="#9aa3b5" strokeWidth="1.5" />
            <g fill="none" stroke="#7c8699" strokeWidth="1.2">
              <rect x="40" y="40" width="340" height="230" />
              <path d="M40 150h130M230 150h150M170 40v110M170 150v120M290 150v120M110 270v0" />
              <path d="M170 90a24 24 0 0 1 24 24M290 196a24 24 0 0 0-24-24M110 150a22 22 0 0 0 22 22" strokeDasharray="0" />
              <rect x="410" y="40" width="160" height="110" />
              <path d="M410 70h160M410 100h160M410 128h160M470 40v110" />
              <rect x="410" y="176" width="160" height="94" strokeDasharray="5 4" />
              <path d="M40 300h530M40 318h330" />
            </g>
            <g fill="#7c8699">
              <circle cx="95" cy="95" r="4" /><circle cx="330" cy="95" r="4" /><circle cx="330" cy="225" r="4" /><circle cx="95" cy="225" r="4" /><circle cx="230" cy="200" r="4" />
            </g>
            <g fill="#9aa3b5"><rect x="426" y="52" width="26" height="6" /><rect x="426" y="82" width="40" height="6" /><rect x="426" y="110" width="32" height="6" /><rect x="484" y="52" width="70" height="6" /><rect x="484" y="82" width="56" height="6" /><rect x="484" y="110" width="62" height="6" /></g>
          </svg>
          {COMMENTS.map((q) => (
            <button
              key={q.id}
              type="button"
              className={`dr-pin dr-${q.kind}${q.id === sel ? " dr-on" : ""}`}
              style={{ left: `${q.x}%`, top: `${q.y}%` }}
              aria-pressed={q.id === sel}
              aria-label={`Comment ${q.id}, ${LABEL[q.kind]}`}
              onClick={() => setSel(q.id)}
            >
              {q.id}
            </button>
          ))}
        </div>

        <div className="dr-panel" role="status" aria-live="polite" key={c.id}>
          <div className="dr-head">
            <strong>Comment {c.id}</strong>
            <span className={`dr-badge dr-${c.kind}`}>{LABEL[c.kind]}</span>
          </div>
          <p className="dr-quote">“{c.comment}”</p>
          {c.kind === "applied" ? (
            <>
              <p className="dr-did">{c.did}</p>
              <div className="dr-ba">
                <div><small>Before</small><span>{c.before}</span></div>
                <div><small>After</small><span>{c.after}</span></div>
              </div>
              <div className="dr-actions">
                <button type="button" className="dr-yes" aria-pressed={d === "approved"} onClick={() => setDecision({ ...decision, [c.id]: "approved" })}>Approve</button>
                <button type="button" className="dr-no" aria-pressed={d === "rejected"} onClick={() => setDecision({ ...decision, [c.id]: "rejected" })}>Reject</button>
              </div>
            </>
          ) : (
            <p className="dr-did">{c.need}</p>
          )}
        </div>
      </div>

      <figcaption className="dr-legend">
        <span><i className="dr-dot dr-applied" />Applied on the drawing</span>
        <span><i className="dr-dot dr-checklist" />On the engineer checklist</span>
        <em>Illustrative example</em>
      </figcaption>
    </figure>
  );
}
