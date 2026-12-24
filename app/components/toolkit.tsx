import { skillGroups } from "@/app/data/portfolio";
import { TechnologyIcon } from "./technology-icon";
import styles from "./toolkit.module.css";

export function Toolkit() {
  return (
    <section
      id="skills"
      tabIndex={-1}
      className="section container"
      aria-labelledby="skills-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            <span>04</span> TECHNICAL TOOLKIT
          </p>
          <h2 id="skills-title">
            Tools I use<span className="gradient-text">.</span>
          </h2>
        </div>
      </div>
      <div className={styles.directory}>
        {skillGroups.map((group) => (
          <div className={styles.group} key={group.number}>
            <div>
              <h3>{group.title}</h3>
              <p>{group.subtitle}</p>
            </div>
            <ul role="list" aria-label={group.title}>
              {group.items.map((item) => (
                <li key={item}>
                  <TechnologyIcon name={item} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
