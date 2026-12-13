import Link from "next/link";
import { notFound } from "next/navigation";

const projects: Record<
  string,
  {
    title: string;
    category: string;
    year: string;
    description: string;
    image: string;
  }
> = {
  "maison-v": {
    title: "Maison V",
    category: "Brendiranje",
    year: "2025",
    description:
      "Profinjen vizuelni identitet kreiran za bezvremenski luksuzni atelier.",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1800&q=85",
  },
  "aster-atelier": {
    title: "Aster Atelier",
    category: "Pakovanje i digital",
    year: "2024",
    description:
      "Minimalni sistemi dizajnirani da unaprede svaku interakciju sa klijentima.",
    image:
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=1800&q=85",
  },
  "noir-house": {
    title: "Noir House",
    category: "Kreativna direkcija",
    year: "2025",
    description:
      "Sofisticiran identitet za hospitality i enterijerska iskustva.",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=85",
  },
  "velvet-form": {
    title: "Velvet Form",
    category: "Editorial dizajn",
    year: "2024",
    description:
      "Elegantno pripovedanje kroz svedenu tipografiju i kompoziciju.",
    image:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1800&q=85",
  },
};

export function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({ slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects[slug];
  if (!project) notFound();
  return (
    <main className="caseStudy">
      <header>
        <Link href="/">Glasnije®</Link>
        <Link href="/#projects">Sve projekte</Link>
      </header>
      <div className="caseHero">
        <p>
          {project.category} / {project.year}
        </p>
        <h1>{project.title}</h1>
        <span>Case study 2026</span>
      </div>
      <div className="caseImage">
        <img
          src={project.image}
          alt={`Placeholder prikaz projekta ${project.title} — zamijeniti autentičnom fotografijom`}
        />
      </div>
      <div className="caseContent">
        <p className="caseLabel">Brief</p>
        <h2>{project.description}</h2>
        <p>
          Placeholder case study: detaljni pregled strategije, vizuelnog
          sistema, digitalne primjene i rezultata koji će biti zamijenjeni
          stvarnim podacima projekta.
        </p>
      </div>
    </main>
  );
}
