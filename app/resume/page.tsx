import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/app/components/ui-icon";
import { profile, projects } from "@/app/data/portfolio";
import styles from "./resume.module.css";

const title = profile.name + " | Software Engineer Résumé";
const description =
  "Software engineering student and U.S. Army veteran building native Apple apps, AI integrations and web tools. Read the résumé or download the one-page PDF.";
const url = "/resume";
const images = ["/social-preview.png"];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images, type: "website" },
  twitter: { title, description, images, card: "summary_large_image" },
};

const skills = [
  ["Languages", "Swift, Python, TypeScript, JavaScript, HTML5, CSS3"],
  [
    "Apple and mobile",
    "SwiftUI, WidgetKit, Foundation Models, React Native, Expo",
  ],
  [
    "Web and services",
    "React, Next.js, Tailwind CSS, REST APIs, WebSocket, Supabase",
  ],
  [
    "Data and security",
    "SQLite, AsyncStorage, OAuth, Keychain, biometric authentication",
  ],
  ["Development", "Git, GitHub, Xcode, VS Code, Vercel"],
];

const highlights: Record<string, string[]> = {
  helios: [
    "Connected a native macOS client to local Python services over HTTP and WebSocket to display results from AI providers and local search.",
    "Used SQLite to retain research records between sessions and built adapters for on-device models.",
  ],
  oris: [
    "Built an iOS assistant that combines a daily brief, tasks and reminders. Added read-only access to Gmail, Calendar and Drive with on-device summaries of up to 10 previews at a time.",
    "Stored Google sessions in Keychain and implemented biometric app locking. Tested draft retention and layout changes across folded and unfolded screens during a two-device evaluation.",
  ],
  ebooks: [
    "Built reading progress widgets for iPhone and iPad. Added deep links to the selected book and VoiceOver labels with the full title and reading progress.",
  ],
  finance: [
    "Derived balances and spending charts from one transaction list so edits update all totals. Saved entries in browser storage to support account-free use.",
  ],
  jobs: [
    "Implemented search by company and role, application status counts and reusable editing forms. Stored application records locally with AsyncStorage.",
  ],
  portfolio: [
    "Designed and deployed a responsive site with project filters, engineering notes and repository links.",
  ],
};

export default function Resume() {
  return (
    <div className={styles.page}>
      <a href="#resume" className="skip-link">
        Skip to résumé
      </a>
      <nav className={styles.nav} aria-label="Résumé">
        <Link href="/">
          <Icon name="arrow" className={styles.back} /> Back to portfolio
        </Link>
        <a href={`mailto:${profile.email}`}>
          <Icon name="mail" /> Contact
        </a>
      </nav>
      <main id="resume" tabIndex={-1}>
        <header className={styles.intro}>
          <div>
            <p className={styles.label}>Résumé</p>
            <h1>{profile.name}</h1>
            <p className={styles.role}>Software Engineer</p>
            <p className={styles.bio}>
              U.S. Army veteran and software engineering student at Western
              Governors University seeking internships and early-career roles. I
              build native tools that keep personal data processing on the
              device.
            </p>
            <address className={styles.contact}>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={profile.github}>
                GitHub <Icon name="northeast" />
              </a>
              <a href={profile.linkedin}>
                LinkedIn <Icon name="northeast" />
              </a>
            </address>
          </div>
          <div className={styles.actions}>
            <a href={profile.resume} download>
              <Icon name="download" /> Download PDF
            </a>
            <a href={profile.resume}>
              View PDF <Icon name="northeast" />
            </a>
          </div>
        </header>
        <div className={styles.columns}>
          <section aria-labelledby="projects">
            <h2 id="projects" className={styles.label}>
              Selected software projects
            </h2>
            {projects.map((project) => (
              <article key={project.id} className={styles.project}>
                <h3>
                  <Link href={`/work/${project.id}`}>
                    {project.title} <Icon name="northeast" />
                  </Link>
                </h3>
                <p className={styles.status}>
                  {project.id === "oris" && "Sole developer · "}
                  {project.status}
                </p>
                {(highlights[project.id] ?? [project.description]).map(
                  (text) => (
                    <p key={text}>{text}</p>
                  ),
                )}
                {project.access === "public" && (
                  <a
                    className={styles.source}
                    href={project.github}
                    aria-label={`View source for ${project.title} on GitHub`}
                  >
                    <Icon name="github" width="16" height="16" /> View source
                  </a>
                )}
              </article>
            ))}
          </section>
          <div className={styles.background}>
            <section>
              <h2 className={styles.label}>Technical skills</h2>
              <dl>
                {skills.map(([name, tools]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{tools}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section>
              <h2 className={styles.label}>Education</h2>
              <h3>Western Governors University</h3>
              <p>Bachelor of Science in Software Engineering, in progress</p>
            </section>
            <section>
              <h2 className={styles.label}>Military experience</h2>
              <h3>United States Army</h3>
              <p>Infantryman (11B)</p>
              <p>
                Tracked equipment and maintained operational records and
                administrative documentation for the unit.
              </p>
            </section>
          </div>
        </div>
      </main>
      <footer className={styles.nav}>
        <Link href="/">
          <Icon name="arrow" className={styles.back} /> Portfolio
        </Link>
        <a href={profile.resume} download>
          <Icon name="download" /> Download PDF
        </a>
      </footer>
    </div>
  );
}
