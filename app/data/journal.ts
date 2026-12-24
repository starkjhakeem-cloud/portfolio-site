type Article = {
  slug: string;
  project: string;
  title: string;
  description: string;
  opening: string;
  example: { title: string; rows: [string, string][] };
  sections: { title: string; body: string }[];
};

export const articles: Article[] = [
  {
    slug: "summarizing-previews",
    project: "oris",
    title: "What can a file name tell an AI?",
    description:
      "How I decide which claims an on-device summary can make from a handful of Google Drive previews.",
    opening:
      "Imagine that a file called “Budget approved” appeared in Drive this morning. Would you tell someone their budget had been approved? I wouldn’t. It could be an empty template, or a copy of last year’s decision. That distinction shaped how I built summaries as the sole developer of ORIS.",
    example: {
      title: "A fictional Drive preview",
      rows: [
        ["Available fields", "Budget approved.pdf · Modified Monday"],
        [
          "Supported",
          "A file named “Budget approved.pdf” was modified Monday.",
        ],
        ["Unsupported", "Finance approved the budget on Monday."],
      ],
    },
    sections: [
      {
        title: "Choose the evidence first",
        body: "ORIS uses read-only connections to Gmail, Calendar and Drive. I send up to ten previews to a model running on the phone. Each source supports different questions. A calendar event can tell me when a meeting starts. A file name and a modification date can tell me that a document changed. Neither of those Drive fields tells me who edited the document or what they decided.",
      },
      {
        title: "A limit cuts both ways",
        body: "Keeping the input small reduces the amount of personal material the model sees. It also makes words like “only” risky. If three of ten previews mention a project, I can count three matches in that sample. I can’t conclude the entire account contains just three relevant files. The distinction matters when someone is deciding whether to keep looking.",
      },
      {
        title: "Read the answer backwards",
        body: "I’ve checked generated summaries against the previews on a phone. One review technique I’d like to make repeatable is to underline each person, action and date in a summary, then point to the field that supports it. In the example above, the date survives that check. The department and the decision both fail it. That gives me a specific failure to investigate even when the sentence sounds convincing.",
      },
    ],
  },
  {
    slug: "widget-progress",
    project: "ebooks",
    title: "Which book should a widget open?",
    description:
      "Why a tap should follow the title still on screen, even when the reader has moved on.",
    opening:
      "A reading widget seems simple until you open a second book. Say I leave a novel on page 82, then switch to a collection of essays in the app. For a moment, the widget might still show the novel. If I tap that title, I expect to go back to the novel.",
    example: {
      title: "A timing test with two books",
      rows: [
        ["On screen", "The widget shows book A at 64%."],
        ["In the app", "I switch to book B before the widget refreshes."],
        ["Expected tap", "Book A opens at its saved position."],
      ],
    },
    sections: [
      {
        title: "Keep the destination with the title",
        body: "In eBooks Widget, the app and extension share reading progress through an App Group. WidgetKit controls when a requested update becomes visible. I give each widget a link to the book it displays. That keeps the title and the destination together, even during the gap between saving a change and seeing it on the Home Screen.",
      },
      {
        title: "Treat a percentage as a label",
        body: "For one demonstration book, 82 of 128 pages works out to 64.0625%. Showing 64% is enough to give me a sense of progress. The exact page still matters when I resume. In a 600-page book, several different pages can round to the same percentage, so reconstructing a page from that label would be unreliable.",
      },
      {
        title: "Decide what disappears first",
        body: "In the smallest inline layout, the percentage gives way to a long title. In the rectangular layout, progress gets its own row. I checked the extremes of zero and full progress in the simulator and followed Lock Screen links on a phone. A useful next check is to repeat the two-book scenario with VoiceOver and compare what I hear with the book that opens.",
      },
    ],
  },
  {
    slug: "desktop-recovery",
    project: "helios",
    title: "When a desktop reply stops halfway",
    description:
      "A recovery test I’m designing for a Swift interface connected to local Python services.",
    opening:
      "A desktop assistant has shown the first sentence of an answer. Then the connection drops. The screen still contains readable text, but the next sentence might have qualified the first. How should a reader know whether the answer is complete?",
    example: {
      title: "Proposed interruption tests",
      rows: [
        [
          "Before any reply",
          "Can I tell that the request is still unresolved?",
        ],
        [
          "During a reply",
          "Can I distinguish a fragment from a complete answer?",
        ],
        [
          "After reconnecting",
          "Can I tell whether a retry would repeat finished work?",
        ],
      ],
    },
    sections: [
      {
        title: "Three different observations",
        body: "HELIOS ONE is my private research prototype. I built a native macOS interface in Swift, connected it to local services in Python and used SQLite to persist research records. HTTP handles individual requests and WebSockets carry ongoing messages. That gives me three places to look during an interruption. What did the interface show? What did the service finish? What survived a restart?",
      },
      {
        title: "Test the awkward case first",
        body: "I’m especially interested in the interval after a service finishes work and before the interface learns about it. A missing final message could look identical to a service failure from the user’s seat. An automatic retry could then repeat completed work. I’d start with a short, recognizable test prompt and interrupt the connection at that point.",
      },
      {
        title: "Define what counts as recovery",
        body: "For each run, I’d compare what appeared before the interruption with the saved record and the view after reopening the app. I want a visible distinction between partial and complete output, and one clear outcome after a retry. These are criteria for the next evaluation. The working connection and persistence layer establish a starting point, and recovery is still an open research question.",
      },
    ],
  },
];
