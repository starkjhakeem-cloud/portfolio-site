export const profile = {
  name: "Jhakeem Moultrie",
  email: "starkjhakeem@gmail.com",
  github: "https://github.com/starkjhakeem-cloud",
  linkedin: "https://www.linkedin.com/in/jhakeem-moultrie-29907b400/",
  resume: "/Jhakeem_Moultrie_Software_Engineer_Resume.pdf",
  siteUrl: "https://portfolio-site-mu-sage.vercel.app",
} as const;

export type ProjectCategory = "Systems" | "Web" | "Mobile";

export const chapters = [
  "The problem",
  "Architecture",
  "The hard part",
  "Trade-offs",
  "Validation",
  "Next steps",
] as const;

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  kind: string;
  status: string;
  description: string;
  stack: string[];
  flow: [string, string, string];
  study: [string, string, string, string, string, string];
} & (
  | { access: "proprietary"; github?: never; image?: never; imageAlt?: never }
  | { access: "public"; github: string; image?: string; imageAlt?: string }
);

export const projects: Project[] = [
  {
    id: "helios",
    title: "HELIOS ONE",
    category: "Systems",
    kind: "AI systems engineering",
    access: "proprietary",
    status: "Research prototype",
    description:
      "A native macOS companion for exploring how AI providers can use locally stored context. I built the Swift interface, Python services and persistence layer.",
    stack: ["Swift", "Python", "SQLite", "WebSockets"],
    flow: ["macOS companion", "Local services", "Storage & providers"],
    study: [
      "I wanted to study how a desktop assistant could pick up where a previous session ended. That meant deciding what to keep between sessions and how to make it available to different AI providers.",
      "I used Swift for the desktop client and Python for local services. SQLite stores research records between sessions. Provider adapters let me work with different AI capabilities, including on-device models when available.",
      "A single request has a clear end. An ongoing conversation also needs updates while the interface stays responsive. I used HTTP for individual requests and WebSockets for ongoing messages.",
      "Separate processes let me change provider integrations independently of the interface. That also makes interrupted connections and incomplete results part of the user experience I have to design for.",
      "The prototype connects the desktop interface to local services, stores records and displays provider responses. Reliability across interruptions and the quality of recalled context still need systematic evaluation.",
      "I plan to test recovery after service interruptions and compare answers with and without retrieved context. Broader reasoning capabilities remain research goals.",
    ],
  },
  {
    id: "oris",
    title: "ORIS",
    category: "Mobile",
    kind: "Native iOS engineering",
    access: "proprietary",
    status: "Private field test",
    description:
      "An iPhone app for planning the day, checking tasks and reading short personal summaries. I built the interface and kept the summarization on the phone.",
    stack: ["SwiftUI", "Foundation Models", "WidgetKit", "OAuth"],
    flow: ["Read-only previews", "On-device summary", "Review in ORIS"],
    study: [
      "I wanted to see what needed my attention without opening a calendar, an inbox and a task list every morning. Daily Brief brings the day together, and Ask ORIS lets me follow up with a question.",
      "The iOS app requests read-only access to Gmail, Calendar and Drive. It prepares up to ten previews for an on-device model. Network services supply live data, while the phone generates summaries. I use Keychain for saved sessions and biometric authentication to protect access.",
      "When a phone unfolds, a change in layout can interrupt a draft. I kept the unsent text and expanded brief independent of the screen layout so that changing the available width preserves the work in progress.",
      "Short previews limit how much sensitive content reaches the model. They also limit what it can conclude. For Drive, I summarize file names and modification dates without claiming to know what changed inside a document.",
      "I checked summaries against previews, reopened connected services and tested an unsent draft across layout changes. A two-week trial on two phones is tracking response times, battery use and recovery after signal loss. I verified an encrypted test notification on one locked phone. Delivery on the second phone remains unresolved.",
      "I’ll compare issue frequency and impact across the two devices. Lost work and privacy concerns come first, followed by timeouts, battery use and interruptions to everyday tasks.",
    ],
  },
  {
    id: "ebooks",
    title: "eBooks Widget",
    category: "Mobile",
    kind: "Home and Lock Screen widgets",
    access: "proprietary",
    status: "Independent prototype",
    description:
      "Reading progress at a glance on iPhone and iPad. A tap opens the book shown on the widget and its saved reading position.",
    stack: ["SwiftUI", "WidgetKit", "App Groups"],
    flow: ["Reading app", "Shared local record", "Widget timeline"],
    study: [
      "I wanted to resume a book without searching my library. A small widget needs to identify the book, convey progress and take me straight to the right place.",
      "The app and widget extension share reading progress through an App Group. Each widget links to the book it displays. The prototype ships with four demonstration books.",
      "A long title can crowd out the progress display. In the inline layout, the percentage drops away first. The rectangular layout gives progress its own line.",
      "Keeping progress local avoids a sign-in step. It also means progress stays on one device, and WidgetKit decides when to display a requested update.",
      "I checked layouts at zero and full progress in the simulator and followed links from the Lock Screen on a phone. Tests cover malformed links and failed saves.",
      "I want to listen to the VoiceOver output on hardware and check how gracefully the smallest layouts handle longer titles and larger text.",
    ],
  },
  {
    id: "portfolio",
    title: "Engineering Portfolio",
    category: "Web",
    kind: "Design and frontend engineering",
    access: "public",
    status: "Live website",
    github: profile.github + "/portfolio-site",
    description:
      "The site you’re reading. Six engineering studies connect public code and private research through accessible, responsive project pages.",
    stack: ["Next.js", "React", "TypeScript", "CSS"],
    flow: ["Typed project data", "Static pages", "Interactive previews"],
    study: [
      "A recruiter may have seconds to scan a project. An engineer may want to understand a specific decision. I wanted both readers to find what they need without exposing private project materials.",
      "A typed project catalogue supplies the homepage, detail pages, search metadata and sitemap. Next.js builds a route for each study. Filters and sample previews run in the browser.",
      "Private work needs a clear boundary. The project types exclude source links and screenshot fields for private entries. I use conceptual visuals and fictional examples to explain the user experience.",
      "Static pages keep the studies readable without a live service. Updating a project requires a build, a reasonable cost for a collection I maintain myself.",
      "Checks cover platform filters, navigation, the downloadable résumé, project routes and the absence of private source links. I also check the layout at narrow and wide screen sizes.",
      "I want to learn which evidence reviewers look for first and use their feedback to shorten the path to the relevant code or case study.",
    ],
  },
  {
    id: "finance",
    title: "Finance Tracker Dashboard",
    category: "Web",
    kind: "Data visualization",
    access: "public",
    status: "Public prototype",
    github: profile.github + "/finance-tracker-dashboard",
    image: "/projects/finance-dashboard.webp",
    imageAlt: "Finance dashboard with transaction list and category chart",
    description:
      "A browser dashboard that recalculates balances, spending categories and charts whenever a transaction changes.",
    stack: ["Next.js", "TypeScript", "Recharts", "Tailwind CSS"],
    flow: ["Transaction editor", "Shared records", "Totals & charts"],
    study: [
      "A list of purchases makes it hard to see where money goes. I wanted to compare income and spending while keeping each entry easy to correct.",
      "A Next.js client page manages typed transaction records. Separate React components handle entry, editing, the transaction list and Recharts visualizations.",
      "An edit can change the amount, category and date at once. I derive balances and chart series from the same list so one correction updates every view.",
      "Browser storage keeps setup simple and avoids an account requirement. Records stay in the current browser and do not sync across devices.",
      "The repository documents the dashboard and transaction flow. A useful consistency check is to move an expense to another category and verify that the total stays fixed while both categories change.",
      "I’d add regression tests for category changes, month boundaries and recovery from invalid saved records.",
    ],
  },
  {
    id: "jobs",
    title: "Job Application Tracker",
    category: "Mobile",
    kind: "Cross-platform development",
    access: "public",
    status: "Public prototype",
    github: profile.github + "/job-tracker-react-native",
    image: "/projects/job-tracker.webp",
    imageAlt: "Job tracker with application counts, search and status filters",
    description:
      "A mobile application log with role and company search, status filters and a running count of opportunities at each stage.",
    stack: ["React Native", "Expo", "AsyncStorage"],
    flow: ["Application form", "Local records", "Search & counts"],
    study: [
      "When several applications are in flight, I need to see which companies I’ve contacted and where each conversation stands.",
      "An Expo Router screen holds application records. Reusable cards and a modal form handle display and edits. AsyncStorage persists the list on the phone.",
      "Search and status selection need to work together. I derive the visible list from the records and active filters so a search never changes the saved applications.",
      "Local persistence lets me use the tracker without creating an account. The trade-off is that a second device has no copy of the application history.",
      "Reviewing the filter logic revealed a mismatch. One chip uses “Offers” while saved records use “Offer”. A matching application can disappear from that filtered view.",
      "I’d normalize the status values and add a test for each filter. Date validation and recovery from interrupted saves come next.",
    ],
  },
];

export const skillGroups = [
  {
    number: "01",
    title: "Native Apple apps",
    subtitle: "ORIS and eBooks Widget",
    icon: "code",
    items: ["Swift", "SwiftUI", "WidgetKit", "App Groups", "Xcode"],
  },
  {
    number: "02",
    title: "AI and local data",
    subtitle: "HELIOS ONE and ORIS",
    icon: "database",
    items: [
      "Foundation Models",
      "On-device inference",
      "Provider integration",
      "SQLite",
    ],
  },
  {
    number: "03",
    title: "Backend services",
    subtitle: "HELIOS ONE and ORIS",
    icon: "terminal",
    items: ["Python", "HTTP APIs", "WebSockets", "Serverless functions"],
  },
  {
    number: "04",
    title: "Privacy and access",
    subtitle: "ORIS",
    icon: "lock",
    items: [
      "OAuth",
      "Keychain",
      "Biometric authentication",
      "Read-only permissions",
    ],
  },
  {
    number: "05",
    title: "Web and mobile",
    subtitle: "Finance and job trackers",
    icon: "code",
    items: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "React Native",
      "Expo",
      "Tailwind CSS",
    ],
  },
  {
    number: "06",
    title: "Testing and delivery",
    subtitle: "From device checks to this website",
    icon: "terminal",
    items: ["Git", "GitHub", "Vercel", "Device testing", "Responsive layouts"],
  },
] as const;
