"use client";

import { useState } from "react";
import type { Project } from "@/app/data/portfolio";
import { Icon } from "@/app/components/ui-icon";
import styles from "./walkthrough.module.css";

type Sample = {
  option: string;
  frames: [string[], string[], string[]];
};
type Story = {
  question: string;
  explanations: [string, string, string];
  samples: Sample[];
};

const stories: Record<"oris" | "helios", Story> = {
  helios: {
    question: "What does a saved research note change?",
    explanations: [
      "Start with the same question in the desktop companion. Switch between the two examples to see how the available context changes the answer.",
      "The Swift interface talks to local Python services. Here, the question stays the same while the example varies whether an earlier note is available.",
      "The provider can use the details supplied with a question. Try removing the note to see which facts the answer would have to leave out.",
    ],
    samples: [
      {
        option: "With a note",
        frames: [
          ["Question", "What should I compare in the next trial?"],
          [
            "Saved note",
            "Compare keyboard and voice input. Track corrections and completion time.",
          ],
          [
            "Possible reply",
            "Try the same task by keyboard and by voice. Record how long each takes and count the corrections.",
          ],
        ],
      },
      {
        option: "Without a note",
        frames: [
          ["Question", "What should I compare in the next trial?"],
          [
            "No saved note",
            "Only the question is available. It doesn’t identify the input methods or measurements.",
          ],
          [
            "Possible reply",
            "Which two approaches are you testing? What would count as a better result?",
          ],
        ],
      },
    ],
  },
  oris: {
    question: "How much can a preview tell you?",
    explanations: [
      "Choose a source to inspect the sample data. ORIS has read-only access, and each source provides different kinds of evidence.",
      "The phone prepares a small set of fields for its local model. A meeting has a start time. A file’s modification time tells us nothing about the edits themselves.",
      "Compare the sample summary with its source. It should preserve the important details and leave out anything the previews can’t establish.",
    ],
    samples: [
      {
        option: "Calendar",
        frames: [
          [
            "Two event previews",
            "10:00 AM   ·   Prototype review",
            "12:00 PM   ·   Walk",
          ],
          [
            "Local model input",
            "Event titles and start times. No end times or availability information.",
          ],
          [
            "Sample summary",
            "The prototype review starts at 10 AM. A walk is scheduled for noon.",
          ],
        ],
      },
      {
        option: "Drive",
        frames: [
          [
            "Two file previews",
            "9:15 AM   ·   Sketches.pdf",
            "9:30 AM   ·   Meeting notes.txt",
          ],
          [
            "Local model input",
            "File names and modification times. No document contents or editor identities.",
          ],
          [
            "Sample summary",
            "Sketches.pdf was modified at 9:15 AM and Meeting notes.txt at 9:30 AM.",
          ],
        ],
      },
    ],
  },
};

export function Walkthrough({
  id,
  flow,
}: {
  id: keyof typeof stories;
  flow: Project["flow"];
}) {
  const [step, setStep] = useState(0);
  const [choice, setChoice] = useState(0);
  const story = stories[id];
  const sample = story.samples[choice];
  const [label, ...lines] = sample.frames[step];
  return (
    <div className={styles.story}>
      <div className={styles.controls}>
        <p>{story.question}</p>
        <div
          role="group"
          aria-label="Choose a fictional example"
          className={styles.options}
        >
          {story.samples.map(({ option }, i) => (
            <button
              key={option}
              type="button"
              aria-pressed={i === choice}
              onClick={() => setChoice(i)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      <ol className={styles.path} aria-label="Walkthrough steps">
        {flow.map((name, i) => (
          <li key={name} data-active={step === i}>
            <button
              type="button"
              aria-current={step === i ? "step" : undefined}
              onClick={() => setStep(i)}
            >
              <span>0{i + 1}</span>
              {name}
            </button>
          </li>
        ))}
      </ol>
      <div
        className={styles.scene}
        aria-live="polite"
        aria-atomic="true"
        data-step={step}
      >
        <div>
          <div className={styles.caption}>
            Step {step + 1} of 3 &nbsp; / &nbsp; {sample.option}
          </div>
          <p>{story.explanations[step]}</p>
        </div>
        <div className={styles.window}>
          <div className={styles.caption}>
            <i aria-hidden="true" />
            {label}
          </div>
          <div className={styles.frame} key={sample.option + step}>
            {lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>
      </div>
      <div className={styles.footer}>
        <small>Fictional walkthrough. All responses are prewritten.</small>
        <div className={styles.actions}>
          <button
            type="button"
            aria-label="Previous step"
            disabled={step === 0}
            onClick={() => setStep(step - 1)}
          >
            <Icon name="arrow" width="16" height="16" />
          </button>
          <button
            type="button"
            onClick={() => setStep((step + 1) % flow.length)}
          >
            {step === flow.length - 1 ? "Start again" : "Next step"}{" "}
            <Icon name="arrow" width="16" height="16" />
          </button>
        </div>
      </div>
    </div>
  );
}
