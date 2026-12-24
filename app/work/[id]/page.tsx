import { Walkthrough } from "./walkthrough";
import styles from "./walkthrough.module.css";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, profile, chapters } from "@/app/data/portfolio";
import { ProjectVisual } from "@/app/components/project-visual";
import { Icon } from "@/app/components/ui-icon";

type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ id }) => ({ id }));
}
async function lookup({ params }: Props) {
  const { id } = await params;
  return projects.find((p) => p.id === id) ?? notFound();
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = await lookup(props);
  const title = p.title + " | " + profile.name;
  const url = "/work/" + p.id;
  const preview =
    p.id === "oris" || p.id === "helios"
      ? "/" + p.id + "-preview.png"
      : "/social-preview.png";
  return {
    title,
    description: p.description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: p.description,
      url,
      type: "article",
      images: [preview],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: p.description,
      images: [preview],
    },
  };
}
export default async function Study(props: Props) {
  const project = await lookup(props);
  const idx = projects.indexOf(project);
  const next = projects[(idx + 1) % projects.length];
  return (
    <>
      <header className="site-header">
        <nav className="container study-nav" aria-label="Case study">
          <Link href="/#projects">← &nbsp; All projects</Link>
          <Link className="study-home" href="/">
            {profile.name}
          </Link>
          <a href={profile.resume} download>
            Résumé <Icon name="download" width="16" height="16" />
          </a>
        </nav>
      </header>
      <main
        className={`container study ${styles.study}`}
        data-product={project.id}
      >
        <article>
          <div className="study-lead">
            <div>
              <p className="eyebrow">
                <span>0{idx + 1}</span> {project.kind.toUpperCase()}
              </p>
              <h1>{project.title}</h1>
              <p className="study-intro">{project.description}</p>
              <p className="byline">
                {project.id === "oris" ? "Sole developer" : "Developer"} ·{" "}
                {profile.name}
              </p>
              <ul className="tag-list">
                {project.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="project-links">
                {(project.id === "oris" || project.id === "helios") && (
                  <a href="#walkthrough" className={styles.jump}>
                    Explore the flow <Icon name="down" width="16" height="16" />
                  </a>
                )}
                <span>{project.status}</span>
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="github" width="18" height="18" /> View source
                  </a>
                ) : (
                  <span className="private-label">
                    <Icon name="lock" width="15" height="15" />
                    Private source
                  </span>
                )}
              </div>
            </div>
            <figure>
              <ProjectVisual project={project} />
              {project.access === "proprietary" && (
                <figcaption>
                  {project.id === "helios"
                    ? "Concept artwork for the research project."
                    : project.id === "oris"
                      ? "Try the three views below the phone. All content is fictional."
                      : "Drag the slider to preview a saved reading position."}
                </figcaption>
              )}
            </figure>
          </div>
          <details id="walkthrough" className={`blueprint ${styles.map}`} open>
            <summary>
              Architecture overview <Icon name="plus" width="18" height="18" />
            </summary>
            {project.id === "oris" || project.id === "helios" ? (
              <Walkthrough id={project.id} flow={project.flow} />
            ) : (
              <ol>
                {project.flow.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            )}
            {project.id === "oris" && (
              <p className="flow-extra">
                I use a separate path for financial updates. A serverless relay
                handles read-only Plaid requests and sends encrypted
                notifications through Apple Push Notification service. The
                iPhone applies the alert rules. Delivery depends on when new
                data reaches the relay.
              </p>
            )}
          </details>
          <div className="study-body">
            {chapters.map((name, i) => (
              <section key={name}>
                <h2>{name}</h2>
                <p>{project.study[i]}</p>
              </section>
            ))}
          </div>
        </article>
        <nav className="study-next" aria-label="More work">
          <Link href="/#contact">Contact me</Link>
          <Link href={"/work/" + next.id}>
            Next &nbsp;·&nbsp; {next.title} →
          </Link>
        </nav>
      </main>
    </>
  );
}
