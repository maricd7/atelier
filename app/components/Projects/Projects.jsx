"use client";

import styles from "./projects.module.css";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "Maison V",
    category: "Brendiranje",
    year: "2025",
    description:
      "Profinjen vizuelni identitet kreiran za bezvremenski luksuzni atelier.",
  },
  {
    title: "Aster Atelier",
    category: "Pakovanje i digital",
    year: "2024",
    description:
      "Minimalni sistemi dizajnirani da unaprede svaku interakciju sa klijentima.",
  },
  {
    title: "Noir House",
    category: "Kreativna direkcija",
    year: "2025",
    description:
      "Sofisticiran identitet za hospitality i enterijerska iskustva.",
  },
  {
    title: "Velvet Form",
    category: "Editorial dizajn",
    year: "2024",
    description:
      "Elegantno pripovedanje kroz svedenu tipografiju i kompoziciju.",
  },
];

export default function Projects() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const listRef = useRef(null);

  useGSAP(
    () => {
      const ctx = gsap.context(() => {
        // HEADER ANIMATION
        gsap.from(headerRef.current.children, {
          y: 40,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 80%",
          },
        });

        // ROWS ANIMATION (luxury stagger reveal)
        gsap.from(".project-row", {
          y: 60,
          opacity: 0,
          scale: 0.98,
          duration: 1,
          ease: "power4.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: listRef.current,
            start: "top 75%",
          },
        });

        // SUBTLE PARALLAX LIFT FOR LIST
        gsap.to(listRef.current, {
          y: -20,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        // ROW HOVER MICRO INTERACTION (premium feel)
        const rows = gsap.utils.toArray(".project-row");

        rows.forEach((row) => {
          row.addEventListener("mouseenter", () => {
            gsap.to(row, {
              x: 8,
              duration: 0.4,
              ease: "power2.out",
            });
          });

          row.addEventListener("mouseleave", () => {
            gsap.to(row, {
              x: 0,
              duration: 0.4,
              ease: "power2.out",
            });
          });
        });
      }, sectionRef);

      return () => ctx.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className={styles.projectsSection}>
      <div ref={headerRef} className={styles.projectsHeader}>
        <p className={styles.sectionLabel}>Nasi projekti</p>

        <h2 className={styles.sectionTitle}>
          Projekti koji inspirišu, izazivaju i ostaju u sećanju. <br />
          <br />
        </h2>
      </div>

      <div ref={listRef} className={styles.list}>
        {projects.map((project, index) => (
          <article key={project.title} className={`project-row ${styles.row}`}>
            <span className={styles.rowIndex}>
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className={styles.rowMain}>
              <h3 className={styles.rowTitle}>{project.title}</h3>

              <p className={styles.rowMeta}>
                {project.category} • {project.year}
              </p>
            </div>

            <p className={styles.rowDescription}>{project.description}</p>

            <span className={styles.rowArrow}>↗</span>
          </article>
        ))}
      </div>
    </section>
  );
}
