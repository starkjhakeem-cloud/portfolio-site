import { Navigation } from "@/app/components/navigation";
import Link from "next/link";
import Image from "next/image";
import { Journal } from "@/app/components/journal";
import { Orbit } from "@/app/components/orbit";
import { ProjectShowcase } from "@/app/components/project-showcase";
import { CopyEmail } from "@/app/components/copy-email";
import { Icon } from "@/app/components/ui-icon";
import { Toolkit } from "@/app/components/toolkit";
import { profile, projects } from "@/app/data/portfolio";

export default function Portfolio() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <link
        rel="preload"
        as="image"
        href="/projects/field-small.webp"
        media="(max-width: 680px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href="/projects/field.webp"
        media="(width > 680px)"
        fetchPriority="high"
      />
      <Navigation />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: profile.name,
            url: profile.siteUrl,
            sameAs: [profile.github, profile.linkedin],
            description:
              "Software engineering student at Western Governors University and U.S. Army veteran building native Apple apps, AI integrations and web applications.",
          }).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Featured engineering projects",
            numberOfItems: projects.length,
            itemListElement: projects.map((project, index) => ({
              "@type": "ListItem",
              position: index + 1,
              item: {
                "@type": "CreativeWork",
                name: project.title,
                genre: project.kind,
                description: project.description,
                url: `${profile.siteUrl}/work/${project.id}`,
                author: { "@type": "Person", name: profile.name },
                creativeWorkStatus: project.status,
              },
            })),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <main id="main" tabIndex={-1}>
        <section
          id="top"
          tabIndex={-1}
          className="hero intro"
          aria-labelledby="hero-title"
        >
          <div className="container intro-body">
            <div className="intro-copy">
              <p className="availability">
                <span className="status-dot" /> Open to internships and
                early-career roles
              </p>
              <h1 id="hero-title">
                I build apps for
                <br />
                <span className="gradient-text">iPhone and Mac.</span>
              </h1>
              <p className="intro-summary">
                I’m a U.S. Army veteran and software engineering student working
                with Swift, Python and on-device AI.
              </p>
            </div>
            <Orbit />
          </div>
        </section>
        <section
          id="projects"
          tabIndex={-1}
          className="container work-section"
          aria-labelledby="projects-title"
        >
          <ProjectShowcase />
          <a
            className="text-link all-repositories"
            href={profile.github + "?tab=repositories"}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>
              Explore GitHub <Icon name="northeast" width="16" height="16" />
            </span>
          </a>
        </section>

        <Journal />
        <section
          id="about"
          tabIndex={-1}
          className="about-section section"
          aria-labelledby="about-title"
        >
          <div className="container about-grid">
            <div>
              <p className="eyebrow">
                <span>03</span> THE PERSON BEHIND THE CODE
              </p>
              <h2 id="about-title">
                From the Army
                <br />
                <span className="text-muted">to engineering.</span>
              </h2>
              <div className="author">
                <Image
                  src="/jhakeem-moultrie.webp"
                  alt={profile.name}
                  width={112}
                  height={112}
                  sizes="(max-width: 767px) 76px, 112px"
                />
                <div className="about-signature">
                  {profile.name}
                  <span>Software Engineer</span>
                </div>
              </div>
            </div>
            <div className="about-content">
              <p className="about-lead">
                I like the parts of software you notice when something goes
                wrong.
              </p>
              <p>
                Does your draft survive a layout change? What happens to a
                summary when the connection drops? Those are two of the
                questions I’m testing in ORIS, an iPhone app I developed
                independently.
              </p>
              <p>
                My time in the U.S. Army taught me to take responsibility for
                the outcome, especially when a plan changes. At Western
                Governors University, I’m bringing that habit to software
                engineering. I’m looking for a team where I can build native
                apps or the services behind them.
              </p>
              <div className="about-facts">
                <div>
                  <Icon name="code" />
                  <span>
                    Currently studying<strong>B.S. Software Engineering</strong>
                    <small>Western Governors University</small>
                  </span>
                </div>
                <div>
                  <Icon name="globe" />
                  <span>
                    Previously served<strong>United States Army</strong>
                    <small>Discipline. Accountability. Teamwork.</small>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Toolkit />

        <section
          id="resume"
          tabIndex={-1}
          className="container resume-section"
          aria-labelledby="resume-title"
        >
          <div className="resume-card">
            <div className="resume-icon">
              <Icon name="file" width="30" height="30" />
            </div>
            <div className="resume-copy">
              <p className="eyebrow">THE SHORT VERSION</p>
              <h2 id="resume-title">My background, in one place.</h2>
              <p>
                Education, technical skills, projects, and military experience.{" "}
                <Link className="preview-link" href="/resume">
                  Read online
                </Link>
              </p>
            </div>
            <a
              className="button button-outline"
              href={profile.resume}
              download="Jhakeem_Moultrie_Software_Engineer_Resume.pdf"
              aria-label="Download résumé PDF for Jhakeem Moultrie"
            >
              Download résumé <span className="mono">PDF</span>
              <Icon name="download" width="18" height="18" />
            </a>
          </div>
        </section>

        <section
          id="contact"
          tabIndex={-1}
          className="section contact-section"
          aria-labelledby="contact-title"
        >
          <div className="contact-glow" aria-hidden="true" />
          <div className="container contact-content">
            <p className="eyebrow">
              <span>05</span> WHAT’S NEXT?
            </p>
            <p className="contact-availability">
              <span className="status-dot" /> Open to internships and
              early-career roles
            </p>
            <h2 id="contact-title">
              Let’s <span className="gradient-text">talk.</span>
            </h2>
            <p className="contact-description">
              Have an internship, an engineering role, or an interesting
              problem?
              <br className="desktop-break" /> I’d love to hear about it. Let’s
              build something useful.
            </p>
            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email}
              <Icon name="northeast" width="30" height="30" />
            </a>
            <div className="contact-actions">
              <CopyEmail />
              <span className="contact-divider" />
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <Icon name="northeast" width="15" height="15" />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <Icon name="northeast" width="15" height="15" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-content">
          <a href="#top" className="footer-brand" aria-label="jm. Back to top">
            jm<span>.</span>
          </a>
          <p>
            © {new Date().getFullYear()} Jhakeem Moultrie
            <span>Designed &amp; developed by Jhakeem Moultrie.</span>
          </p>
          <a className="back-top" href="#top">
            Back to top <Icon name="arrow" width="16" height="16" />
          </a>
        </div>
        <p className="container privacy-line">
          I use Vercel Web Analytics to count page views without cookies. I
          exclude query strings and skip visits with Global Privacy Control or
          Do Not Track enabled.
        </p>
      </footer>
    </>
  );
}
