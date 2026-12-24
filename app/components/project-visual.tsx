import Image from "next/image";
import type { Project } from "@/app/data/portfolio";
import { OrisSample, BookSample } from "./samples";

export function ProjectVisual({ project: p }: { project: Project }) {
  const finance = p.id === "finance";
  return (
    <div className={`artboard art-${p.id}`}>
      <span className="plate mono">
        {p.id === "helios"
          ? "CONCEPT VISUAL"
          : p.image
            ? "PROJECT SCREENSHOT"
            : p.id === "portfolio"
              ? "WEB DESIGN"
              : "INTERACTIVE MOCKUP"}
      </span>
      {p.id === "helios" && (
        <div className="solar" aria-hidden="true">
          <div className="halo" />
          <span>
            HELIOS <b>ONE</b>
          </span>
        </div>
      )}
      {p.id === "oris" && <OrisSample />}
      {p.id === "ebooks" && <BookSample />}
      {p.id === "portfolio" && (
        <div className="mini-site" aria-hidden="true">
          <div className="browser-chrome">
            <i />
            <i />
            <i />
          </div>
          <div>
            <b>jm.</b>
            <strong>
              Building intelligent
              <br />
              systems and native
              <br />
              <span className="gradient-text">experiences.</span>
            </strong>
            <div className="field" />
          </div>
        </div>
      )}
      {p.image && (
        <a
          className="product-shot"
          href={p.image}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open full-size ${p.title} screenshot in a new tab`}
        >
          {finance && (
            <div className="browser-chrome" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
          )}
          <Image
            src={p.image}
            width={finance ? 1200 : 540}
            height={finance ? 1057 : 1163}
            alt={p.imageAlt ?? p.title}
            sizes={finance ? "(max-width: 600px) 78vw, 400px" : "150px"}
          />
        </a>
      )}
    </div>
  );
}
