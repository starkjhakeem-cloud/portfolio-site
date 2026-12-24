import Link from "next/link";
import { articles } from "@/app/data/journal";
import { projects } from "@/app/data/portfolio";
import { Icon } from "./ui-icon";
import styles from "./journal.module.css";

export function Journal() {
  return (
    <section
      className={`container section ${styles.journal}`}
      id="journal"
      tabIndex={-1}
      aria-labelledby="journal-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            <span>02</span> ENGINEERING JOURNAL
          </p>
          <h2 id="journal-title">
            Notes from <span className="text-muted">the build</span>
          </h2>
        </div>
        <p className="section-description">
          Three decisions from my projects, each with an example you can work
          through.
        </p>
      </div>
      <ul className={styles.list}>
        {articles.map((article) => (
          <li key={article.slug}>
            <Link href={"/journal/" + article.slug} className={styles.entry}>
              <span className="mono">
                {projects.find((p) => p.id === article.project)?.title}
              </span>
              <div>
                <h3>{article.title}</h3>
                <p>{article.description}</p>
              </div>
              <Icon name="arrow" width="24" height="24" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
