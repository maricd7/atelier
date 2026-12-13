import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Spravice | Glasnije",
  description:
    "Online trgovina Spravice: elektronika, alati, grijalice i kućanski aparati.",
  openGraph: {
    title: "Spravice | Glasnije",
    description:
      "Online trgovina Spravice: elektronika, alati, grijalice i kućanski aparati.",
    type: "article",
  },
};

export default function SpravicePage() {
  return (
    <main className="casePage">
      <header className="caseHeader">
        <Link href="/" aria-label="Glasnije, početna">
          Glasnije®
        </Link>
        <Link href="/#radovi">Svi radovi</Link>
      </header>

      <section className="caseHero" aria-labelledby="project-title">
        <p className="caseMeta">Online trgovina / Next.js shop</p>
        <h1 id="project-title">Spravice</h1>
      </section>

      <p className="caseDescription">
        Spravice je online trgovina koja nudi elektroniku, alate, grijalice,
        bijelu tehniku i kućanske aparate. Kupci mogu platiti pouzećem,
        ostvariti besplatnu dostavu preko 300 KM i zatražiti povrat u roku od 14
        dana.
      </p>

      <div
        className="casePlaceholder"
        role="img"
        aria-label="Mesto za screenshot Spravice projekta"
      >
        <p>
          <strong>Screenshot Spravice</strong>
          <br />
          TODO: dodati lokalnu sliku u public/radovi/spravice/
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
        href="https://www.spravice.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        Posjeti živu spravice.com stranicu ↗
      </a>
    </main>
  );
}
