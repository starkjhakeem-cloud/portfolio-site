import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "@/app/data/journal";
import { profile, projects } from "@/app/data/portfolio";
import { Icon } from "@/app/components/ui-icon";
import styles from "@/app/components/journal.module.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

async function getArticle({ params }: Props) {
  const { slug } = await params;
  return articles.find((entry) => entry.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const article = await getArticle(props);
  const title = article.title + " | " + profile.name;
  const url = "/journal/" + article.slug;
  const images = ["/social-preview.png"];
  return {
    title,
    description: article.description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: article.description,
      type: "article",
      authors: [profile.name],
      url,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: article.description,
      images,
    },
  };
}

export default async function JournalArticle(props: Props) {
  const article = await getArticle(props);
  const project = projects.find((p) => p.id === article.project) ?? notFound();
  const next = articles[(articles.indexOf(article) + 1) % articles.length];
  return (
    <>
      <a className="skip-link" href="#article">
        Skip to article
      </a>
      <header className="site-header">
        <nav className="container study-nav" aria-label="Journal">
          <Link href="/#journal">← Journal</Link>
          <Link href="/" className="study-home">
            {profile.name}
          </Link>
          <a href={profile.resume} download>
            Résumé <Icon name="download" width="16" height="16" />
          </a>
        </nav>
      </header>
      <main className="container" id="article" tabIndex={-1}>
        <article className={styles.article}>
          <header>
            <p className="eyebrow">
              <span>{project.title.toUpperCase()}</span> ENGINEERING JOURNAL
            </p>
            <h1>{article.title}</h1>
            <p className={styles.author}>
              By <Link href="/#about">{profile.name}</Link>
            </p>
          </header>
          <p className={styles.opening}>{article.opening}</p>
          <aside className={styles.example} aria-labelledby="example-title">
            <h2 id="example-title">{article.example.title}</h2>
            <dl>
              {article.example.rows.map(([key, value]) => (
                <div key={key}>
                  <dt>{key}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </aside>
          {article.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </section>
          ))}
          <Link className={styles.study} href={"/work/" + project.id}>
            Read the {project.title} case study{" "}
            <Icon name="arrow" width="18" height="18" />
          </Link>
          <nav aria-label="Related reading" className={styles.next}>
            <Link href="/#journal">All articles</Link>
            <Link href={"/journal/" + next.slug}>Next · {next.title} →</Link>
          </nav>
        </article>
      </main>
    </>
  );
}
