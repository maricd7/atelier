import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Glossa-centar | Glasnije",
  description:
    "Škola stranih jezika Glossa-centar sa programima engleskog i njemačkog jezika.",
  openGraph: {
    title: "Glossa-centar | Glasnije",
    description:
      "Škola stranih jezika Glossa-centar sa programima engleskog i njemačkog jezika.",
    type: "article",
  },
};

export default function GlossaCentarPage() {
  return (
    <main className="casePage">
      <header className="caseHeader">
        <Link href="/" aria-label="Glasnije, početna">
          Glasnije®
        </Link>
        <Link href="/#radovi">Svi radovi</Link>
      </header>

      <section className="caseHero" aria-labelledby="project-title">
        <p className="caseMeta">Škola stranih jezika / WordPress</p>
        <h1 id="project-title">Glossa-centar</h1>
      </section>

      <p className="caseDescription">
        Glossa-centar organizuje kurseve njemačkog i engleskog jezika za odrasle
        i djecu, uživo i online. Centri se nalaze u Banjoj Luci i Tuzli, a škola
        je partner Goethe-Instituta.
      </p>

      <div
        className="casePlaceholder"
        role="img"
        aria-label="Mesto za screenshot Glossa-centar projekta"
      >
        <p>
          <strong>Screenshot Glossa-centar</strong>
          <br />
          TODO: dodati lokalnu sliku u public/radovi/glossa-centar/
        </p>
      </div>

      <section className="caseFields" aria-label="Detalji projekta">
        <article className="caseField">
          <h2>Šta smo radili</h2>
          {/* TODO: popuniti stvarnim opisom rada. */}
          <p>TODO</p>
        </article>
        <article className="caseField">
          <h2>Izazov</h2>
          {/* TODO: popuniti stvarnim opisom izazova. */}
          <p>TODO</p>
        </article>
        <article className="caseField">
          <h2>Rezultat</h2>
          {/* TODO: popuniti stvarnim opisom i provjerenim rezultatima. */}
          <p>TODO</p>
        </article>
      </section>

      <a
        className="caseVisit"
        href="https://www.glossacentar.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        Posjeti živu glossacentar.com stranicu ↗
      </a>
    </main>
  );
}
