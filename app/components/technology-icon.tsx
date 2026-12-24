import type { skillGroups } from "@/app/data/portfolio";
import { Icon } from "./ui-icon";

type Skill = (typeof skillGroups)[number]["items"][number];

const reactMark = (
  <g stroke="#65dafb">
    <circle cx="12" cy="12" r="2.1" fill="#65dafb" stroke="none" />
    {[0, 60, 120].map((angle) => (
      <ellipse key={angle} cx="12" cy="12" rx="11" ry="4.25" transform={`rotate(${angle} 12 12)`} />
    ))}
  </g>
);

function languageMark(letters: "TS" | "JS", background: string) {
  return (
    <g stroke="none">
      <rect x="1" y="1" width="22" height="22" rx="2" fill={background} />
      <text x="21.5" y="20.5" textAnchor="end" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="bold" fill="#08121e">
        {letters}
      </text>
    </g>
  );
}

const marks = {
  Swift: (
    <path fill="#ff8059" stroke="none" d="M14 1C20 5 22 11 21 15c2 2 2.5 5 2 7-2-3-4-3-6-2-6 3-13 0-17-6 5 3 9 4 13 2C9 13 4 8 1 3c4 4 8 7 11 8L5 2c4 4 9 8 12 10 1-3 0-7-3-11Z" />
  ),
  SwiftUI: <path d="m2 7 10-5 10 5-10 5Zm0 5 10 5 10-5M2 17l10 5 10-5" />,
  WidgetKit: <path d="M3 3h7v18H3zm11 0h7v7h-7zm0 11h7v7h-7z" />,
  "App Groups": <path d="M3 3h12v12H3zm6 6h12v12H9z" />,
  Xcode: <path d="m3 20 11-11m-4-3 3-3 7 7-3 3zm9 5 2 2m-9-9-5 1" />,
  "Foundation Models": <path d="m10 4 2.5 6.5L19 13l-6.5 2.5L10 22l-2.5-6.5L1 13l6.5-2.5ZM19 2v6m-3-3h6" />,
  "On-device inference": <path d="M5 5h14v14H5zm4 4h6v6H9zm0-7v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3" />,
  "Provider integration": <path d="m3 9 12 12m-9-9-2 2a4.2 4.2 0 0 0 6 6l2-2M21 15 9 3m9 9 2-2a4.2 4.2 0 0 0-6-6l-2 2M8 10l3-3m3 9 3-3" />,
  Python: (
    <g stroke="none">
      <path fill="#62abe3" d="M6 6V4q0-3 6-3t6 3v4q0 3-3 3H9q-4 0-4 4v3Q1 18 1 12q0-5 4-5h7V6Z" />
      <path fill="#ffda65" d="M18 18v2q0 3-6 3t-6-3v-4q0-3 3-3h6q4 0 4-4V6q4 0 4 6 0 5-4 5h-7v1Z" />
      <circle cx="9" cy="4" r="1" fill="#10151d" />
      <circle cx="15" cy="20" r="1" fill="#10151d" />
    </g>
  ),
  "HTTP APIs": <path d="M2 7h19l-4-4m4 14H2l4 4" />,
  WebSockets: <path d="m8 4-6 8 6 8m8-16 6 8-6 8M7 12h10" />,
  "Serverless functions": <path d="M4 18a5 5 0 0 1 1-9.5 7 7 0 0 1 13 1A4.5 4.5 0 0 1 20 18M13 9l-5 7h7l-5 6" />,
  OAuth: <path d="M12 2 3 6v6q0 6 9 10 9-4 9-10V6zm-4 10 3 3 5-6" />,
  Keychain: <path d="M13 12a5.5 5.5 0 1 0-2-2l-9 9v3h4v-3h3v-3h2Zm3-5h.1" />,
  "Biometric authentication": <path d="M3 11a9 9 0 0 1 18 0M4 17l2-6a6 6 0 0 1 12 0q0 5-2 10M7 20l2-9a3 3 0 0 1 6 0q0 6-2 11m-3-1 2-9m9 2-1 4" />,
  TypeScript: languageMark("TS", "#65b6ff"),
  JavaScript: languageMark("JS", "#f7df52"),
  React: reactMark,
  "React Native": reactMark,
  "Next.js": (
    <g stroke="#edf1f7">
      <circle cx="12" cy="12" r="10.5" />
      <path d="M8 17V7l11 14M16 7v6" />
    </g>
  ),
  Expo: <path d="M3 18 12 5l9 13-9-8Z" fill="#edf1f7" stroke="#edf1f7" />,
  "Tailwind CSS": <path fill="#48c7ed" stroke="none" d="M6 9q2-8 10-3 5 4 8-1-2 9-10 4-5-4-8 0ZM0 18q2-8 10-3 5 4 8-1-2 9-10 4-5-4-8 0Z" />,
  Git: (
    <g stroke="#ff8269">
      <path d="m12 1 11 11-11 11L1 12zm-5 5 9 9m-5-5v7" />
      <circle cx="11" cy="10" r="1.3" />
      <circle cx="16" cy="15" r="1.3" />
      <circle cx="11" cy="17" r="1.3" />
    </g>
  ),
  Vercel: <path fill="#edf1f7" stroke="none" d="M12 2 24 22H0Z" />,
  "Device testing": <path d="M5 2h14v20H5Zm3 9 3 3 5-6m-5 11h2" />,
  "Responsive layouts": <path d="M10 17H2V4h18v3M5 21h6m-2-4v4m5-11h8v11h-8z" />,
};

export function TechnologyIcon({ name }: { name: Skill }) {
  if (name === "SQLite") return <Icon name="database" />;
  if (name === "Read-only permissions") return <Icon name="lock" />;
  if (name === "GitHub") return <Icon name="github" />;

  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      {marks[name]}
    </svg>
  );
}
