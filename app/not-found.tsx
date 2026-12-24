import Link from "next/link";
import { profile } from "./data/portfolio";

export default function NotFound() {
  return (
    <main className="container missing-page">
      <p className="eyebrow">
        <span>404</span> {profile.name}
      </p>
      <h1>
        Page <span className="gradient-text">not found.</span>
      </h1>
      <p className="hero-description">
        That link may be outdated. Browse my projects or open my résumé to see
        my latest work.
      </p>
      <div className="hero-actions">
        <Link className="button button-primary" href="/#projects">
          View projects
        </Link>
        <Link className="button button-quiet" href="/resume">
          View résumé
        </Link>
      </div>
    </main>
  );
}
