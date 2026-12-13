"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { AnimatePresence, motion } from "motion/react";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    slug: "maison-v",
    title: "Maison V",
    category: "Brendiranje",
    year: "2025",
    description:
      "Profinjen vizuelni identitet kreiran za bezvremenski luksuzni atelier.",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=85",
    accent: "#8b6f56",
  },
  {
    slug: "aster-atelier",
    title: "Aster Atelier",
    category: "Pakovanje i digital",
    year: "2024",
    description:
      "Minimalni sistemi dizajnirani da unaprede svaku interakciju sa klijentima.",
    image:
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=1600&q=85",
    accent: "#777b66",
  },
  {
    slug: "noir-house",
    title: "Noir House",
    category: "Kreativna direkcija",
    year: "2025",
    description:
      "Sofisticiran identitet za hospitality i enterijerska iskustva.",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85",
    accent: "#7b5c50",
  },
  {
    slug: "velvet-form",
    title: "Velvet Form",
    category: "Editorial dizajn",
    year: "2024",
    description:
      "Elegantno pripovedanje kroz svedenu tipografiju i kompoziciju.",
    image:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1600&q=85",
    accent: "#9a7f69",
  },
];

const services = [
  [
    "Strategija brenda",
    "Pozicioniramo vašu vrijednost, jasnoće i smjer kroz istraživanje, arhitekturu poruke i strateški sistem koji vodi svaku odluku.",
  ],
  [
    "Vizuelni identitet",
    "Gradimo izdržljive identitete: preciznu tipografsku hi̇erarhiju, znak, boje i sistem koji ostaje prepoznatljiv u svakoj skali.",
  ],
  [
    "Web i digital",
    "Osmišljavamo i razvijamo digitalna iskustva koja spajaju autorski dizajn, brzinu i jasnu funkciju bez nepotrebne kompleksnosti.",
  ],
  [
    "Sadržaj i produkcija",
    "Ujednačavamo fotografiju, pokret i priču u koherentnu produkciju koja brendu daje materijal za dugoročno komuniciranje.",
  ],
  [
    "Performance marketing",
    "Pretvaramo kreativnu strategiju u mjerljive kampanje, testiramo signal po signal i optimizujemo bez gubljenja karaktera.",
  ],
  [
    "Društvene mreže",
    "Kreiramo ritmove objava i redakcijske sisteme koji grade prisustvo, interesovanje i stabilnu zajednicu.",
  ],
];

const testimonials = [
  [
    "Rad sa Glasnije je naš vizuelni identitet pretvorio u nešto bezvremenski elegantno.",
    "Ana Jovanović",
    "Kreativni direktor, Vesper Studio",
  ],
  [
    "Ova saradnja je našem brendu dala tihu sigurnost koja deluje luksuzno bez forsiranja.",
    "Marko Kovač",
    "Osnivač, Atelier Noir",
  ],
  [
    "Svaki detalj je promišljen, smiren i premium — redak spoj koji je podigao našu prezentaciju.",
    "Lena Milić",
    "Brand strateg, House Eleven",
  ],
  [
    "Suptilan identitetski sistem koji i dalje deluje bogato; izvedba je bila precizna i svedena.",
    "Ivan Novak",
    "CEO, Oblique Studio",
  ],
];

function MagneticLink({
  href,
  children,
  primary = false,
}: {
  href: string;
  children: React.ReactNode;
  primary?: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  function move(e: React.MouseEvent) {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    gsap.to(ref.current, {
      x: (e.clientX - (r.left + r.width / 2)) * 0.18,
      y: (e.clientY - (r.top + r.height / 2)) * 0.18,
      duration: 0.4,
      ease: "power3.out",
    });
  }
  function leave() {
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: "elastic.out(1,.4)",
    });
  }
  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={move}
      onMouseLeave={leave}
      className={`cta ${primary ? "ctaPrimary" : "ctaSecondary"}`}
    >
      {children}
    </a>
  );
}

export default function AvenSite() {
  const [preloading, setPreloading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const [preview, setPreview] = useState<(typeof projects)[number] | null>(
    null,
  );
  const cursorRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) {
      setPreloading(false);
    } else {
      gsap.to(progressRef.current, {
        scaleX: 1,
        duration: 1.8,
        ease: "power2.inOut",
        onComplete: () =>
          gsap.to(".preloader", {
            yPercent: -100,
            duration: 0.8,
            ease: "power4.inOut",
            onComplete: () => setPreloading(false),
          }),
      });
    }
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    const moveCursor = (e: MouseEvent) =>
      gsap.to(cursorRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.18,
        ease: "power2.out",
      });
    window.addEventListener("mousemove", moveCursor);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      window.removeEventListener("mousemove", moveCursor);
      gsap.killTweensOf("*");
    };
  }, []);

  useEffect(() => {
    if (preloading) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.from(".heroLineInner", {
        yPercent: 110,
        duration: 1.15,
        stagger: 0.12,
        ease: "power4.out",
        delay: 0.15,
      });
      gsap.utils
        .toArray<HTMLElement>(".reveal")
        .forEach((el) =>
          gsap.from(el, {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 86%" },
          }),
        );
      gsap.utils
        .toArray<HTMLElement>(".parallax")
        .forEach((el) =>
          gsap.to(el, {
            yPercent: 12,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }),
        );
      gsap.utils.toArray<HTMLElement>(".counter").forEach((el) => {
        const end = Number(el.dataset.end);
        gsap.to(el, {
          innerText: end,
          duration: 1.8,
          snap: { innerText: 1 },
          scrollTrigger: { trigger: el, start: "top 82%", once: true },
        });
      });
      gsap.utils
        .toArray<HTMLElement>(".statementWord")
        .forEach((word) =>
          gsap.to(word, {
            opacity: 1,
            y: 0,
            duration: 0.5,
            scrollTrigger: {
              trigger: ".statement",
              start: "top 70%",
              end: "bottom 50%",
              scrub: true,
            },
          }),
        );
    });
    return () => ctx.revert();
  }, [preloading]);

  function enterPreview(project: (typeof projects)[number]) {
    setPreview(project);
    gsap.to(cursorRef.current, {
      scale: 5,
      duration: 0.35,
      ease: "power3.out",
    });
  }
  function leavePreview() {
    setPreview(null);
    gsap.to(cursorRef.current, { scale: 1, duration: 0.35 });
  }
  function movePreview(e: React.MouseEvent) {
    gsap.to(previewRef.current, {
      x: e.clientX + 24,
      y: e.clientY - 180,
      duration: 0.7,
      ease: "power3.out",
    });
  }

  return (
    <>
      <AnimatePresence>
        {preloading && (
          <div className="preloader">
            <div className="preloaderTop">
              <span>Glasnije / Loading</span>
              <span>2026</span>
            </div>
            <div className="preloaderName">GLASNIJE</div>
            <div className="progress">
              <div ref={progressRef} />
            </div>
          </div>
        )}
      </AnimatePresence>
      <div ref={cursorRef} className="cursor">
        <span>Pogledaj</span>
      </div>

      <header className="nav" id="top">
        <Link href="/" className="logo">
          Glasnije<span>®</span>
        </Link>
        <nav className="desktopNav">
          <a href="#projects">Projekti</a>
          <a href="#services">Usluge</a>
          <a href="#about">O nama</a>
          <a href="#contact">Kontakt</a>
        </nav>
        <button
          className="menuButton"
          onClick={() => setMenuOpen(true)}
          aria-label="Otvorite meni"
        >
          <Menu size={20} />
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="menuOverlay"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          >
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Zatvorite meni"
            >
              <X />
            </button>
            {[
              ["Projekti", "#projects"],
              ["Usluge", "#services"],
              ["O nama", "#about"],
              ["Kontakt", "#contact"],
            ].map(([label, href], i) => (
              <motion.a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.25 + i * 0.08 }}
              >
                {label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <section className="hero">
          <div className="heroMeta">
            <span>Beograd / Srbija</span>
            <span>Osnovano 2018</span>
            <span className="available">
              <i /> Dostupni za nove projekte
            </span>
          </div>
          <h1>
            <span className="heroLine">
              <span className="heroLineInner">Gradimo brendove</span>
            </span>
            <span className="heroLine">
              <span className="heroLineInner">koji se pamte.</span>
            </span>
          </h1>
          <div className="heroBottom">
            <p>
              Pomažemo ambicioznim kompanijama da izgrade prepoznatljiv
              identitet koji povećava povjerenje i prodaju.
            </p>
            <div className="heroActions">
              <MagneticLink href="#contact" primary>
                Zakažite besplatnu konsultaciju <ArrowUpRight size={16} />
              </MagneticLink>
              <MagneticLink href="#projects">
                Pogledajte rezultate <ArrowUpRight size={16} />
              </MagneticLink>
            </div>
          </div>
        </section>

        <section id="projects" className="projects section">
          <div className="sectionHead reveal">
            <div>
              <span className="index">01 / 06</span>
              <p>Naši projekti</p>
            </div>
            <h2>
              Projekti koji inspirišu,
              <br />
              izazivaju i ostaju u sećanju.
            </h2>
          </div>
          <div className="projectList" onMouseMove={movePreview}>
            {projects.map((project, i) => (
              <Link
                href={`/projekti/${project.slug}`}
                key={project.slug}
                className="projectRow"
                onMouseEnter={() => enterPreview(project)}
                onMouseLeave={leavePreview}
              >
                <span className="projectIndex">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{project.title}</h3>
                <div>
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </div>
                <p>{project.description}</p>
                <ArrowUpRight className="projectArrow" />
              </Link>
            ))}
          </div>
          <AnimatePresence>
            {preview && (
              <motion.div
                ref={previewRef}
                className="projectPreview"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
              >
                <img
                  src={preview.image}
                  alt="Placeholder prikaz projekta — zamijeniti autentičnom fotografijom"
                />
                <span>{preview.title}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        <section id="services" className="services section">
          <div className="sectionHead reveal">
            <div>
              <span className="index">02 / 06</span>
              <p>Šta radimo</p>
            </div>
            <h2>Od strategije do prisustva.</h2>
          </div>
          <div className="accordion">
            {services.map(([title, copy], i) => (
              <div
                className={`service ${activeService === i ? "active" : ""}`}
                key={title}
              >
                <button
                  onClick={() => setActiveService(activeService === i ? -1 : i)}
                >
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{title}</h3>
                  <b>{activeService === i ? "−" : "+"}</b>
                </button>
                <div className="serviceCopy">
                  <p>{copy}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="about section">
          <div className="sectionHead reveal">
            <div>
              <span className="index">03 / 06</span>
              <p>O agenciji</p>
            </div>
          </div>
          <p className="statement">
            {"Mi radimo sa ambicioznim timovima na stvaranju jasnih, preciznih i trajnih sistema koji ne traže pažnju — zaslužuju je."
              .split(" ")
              .map((word, i) => (
                <span className="statementWord" key={i}>
                  {word}{" "}
                </span>
              ))}
          </p>
          <div className="stats">
            <div>
              <strong className="counter" data-end="48">
                0
              </strong>
              <span>
                projekata / <em>placeholder</em>
              </span>
            </div>
            <div>
              <strong className="counter" data-end="12">
                0
              </strong>
              <span>
                nagrada / <em>placeholder</em>
              </span>
            </div>
            <div>
              <strong className="counter" data-end="9">
                0
              </strong>
              <span>
                godina iskustva / <em>placeholder</em>
              </span>
            </div>
            <div>
              <strong className="counter" data-end="86">
                0
              </strong>
              <span>
                % ponovljenih klijenata / <em>placeholder</em>
              </span>
            </div>
          </div>
        </section>

        <section className="testimonials section">
          <div className="sectionHead reveal">
            <div>
              <span className="index">04 / 06</span>
              <p>Reči klijenata</p>
            </div>
          </div>
          <div className="marquee" data-reduced="false">
            <div className="marqueeTrack marqueeForward">
              {[...testimonials, ...testimonials].map((t, i) => (
                <article key={i}>
                  <p>“{t[0]}”</p>
                  <footer>
                    <b>{t[1]}</b>
                    <span>{t[2]}</span>
                  </footer>
                </article>
              ))}
            </div>
          </div>
          <div className="marquee">
            <div className="marqueeTrack marqueeReverse">
              {[...testimonials, ...testimonials].reverse().map((t, i) => (
                <article key={i}>
                  <p>“{t[0]}”</p>
                  <footer>
                    <b>{t[1]}</b>
                    <span>{t[2]}</span>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="finalCta">
          <div className="sectionHead reveal">
            <div>
              <span className="index">05 / 06</span>
              <p>Počni projekat</p>
            </div>
          </div>
          <h2>Hajde da razgovaramo</h2>
          <MagneticLink href="mailto:hello@glasnije.com" primary>
            hello@glasnije.com <ArrowUpRight />
          </MagneticLink>
        </section>
      </main>

      <footer>
        <div className="footerTop">
          <Link href="/" className="footerLogo">
            Glasnije
          </Link>
          <div>
            <span>Bezveze vrijeme</span>
            <LiveTime />
          </div>
        </div>
        <div className="footerBottom">
          <p>© 2026 Glasnije. Sva prava zadržana.</p>
          <div>
            <a href="#">Instagram ↗</a>
            <a href="#">LinkedIn ↗</a>
            <a href="mailto:hello@glasnije.com">Email ↗</a>
          </div>
        </div>
      </footer>
    </>
  );
}

function LiveTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat("sr-RS", {
          timeZone: "Europe/Belgrade",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date()),
      );
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return <strong>{time} CET</strong>;
}
