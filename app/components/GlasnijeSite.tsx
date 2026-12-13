"use client";

import Link from "next/link";
import { useState } from "react";

const services = [
  [
    "Strategija brenda",
    "Pozicija, poruka i pravila koja određuju smjer brenda.",
  ],
  [
    "Vizuelni identitet",
    "Logo, tipografija, boje i sistemi za dosljednu primjenu.",
  ],
  [
    "Web i digital",
    "Jasna web iskustva koja su brza, korisna i jednostavna za održavanje.",
  ],
  [
    "Sadržaj i produkcija",
    "Fotografija, dizajn i tekstovi prilagođeni brendu i kanalu.",
  ],
  [
    "Performance marketing",
    "Kampanje zasnovane na jasnim ciljevima, testiranju i rezultatima.",
  ],
  [
    "Društvene mreže",
    "Objave, format i ritam objavljivanja bez nasumične produkcije.",
  ],
];

export default function GlasnijeSite() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <a className="skipLink" href="#main-content">
        Preskoči na sadržaj
      </a>

      <header className="siteHeader">
        <Link className="brand" href="/" aria-label="Glasnije, početna">
          Glasnije<span aria-hidden="true">®</span>
        </Link>

        <nav className="desktopNav" aria-label="Glavna navigacija">
          <a href="#radovi">Radovi</a>
          <a href="#usluge">Usluge</a>
          <a href="#kontakt">Kontakt</a>
        </nav>

        <button
          className="menuButton"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Zatvori" : "Meni"}
        </button>
      </header>

      {menuOpen && (
        <nav
          id="mobile-menu"
          className="mobileMenu"
          aria-label="Mobilna navigacija"
        >
          <a href="#radovi" onClick={() => setMenuOpen(false)}>
            Radovi
          </a>
          <a href="#usluge" onClick={() => setMenuOpen(false)}>
            Usluge
          </a>
          <a href="#kontakt" onClick={() => setMenuOpen(false)}>
            Kontakt
          </a>
        </nav>
      )}

      <main id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <div className="heroMeta">
            {/* TODO: potvrditi lokaciju agencije prije objave. */}
            <span>Lokacija: TODO</span>
            {/* TODO: potvrditi godinu osnivanja agencije prije objave. */}
            <span>Osnovano: TODO</span>
          </div>

          <h1 id="hero-title">
            Brand studio
            <br />
            za jasne ideje.
          </h1>

          <div className="heroIntro">
            <p>
              Strategija, dizajn i digitalna iskustva za brendove koje treba
              jasno postaviti i dosljedno predstaviti.
            </p>
            <a className="textLink" href="#radovi">
              Pogledaj radove <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <section
          id="radovi"
          className="section workSection"
          aria-labelledby="work-title"
        >
          <div className="sectionHeading">
            <p>01</p>
            <h2 id="work-title">Radovi</h2>
          </div>

          <div className="workGrid">
            <article className="workCard">
              <div
                className="workImagePlaceholder"
                role="img"
                aria-label="Slika za projekt Spravice će biti dodana"
              >
                <span>Spravice</span>
                <small>TODO: dodati screenshot</small>
              </div>
              <div className="workCardBody">
                <div>
                  <p className="eyebrow">Online trgovina</p>
                  <h3>Spravice</h3>
                </div>
                <p>
                  Prodaja elektronike, alata, grijalica, bijele tehnike i
                  kućanskih aparata.
                </p>
                <div className="workLinks">
                  <Link href="/radovi/spravice">O projektu</Link>
                  <a
                    href="https://www.spravice.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Živi sajt ↗
                  </a>
                </div>
              </div>
            </article>

            <article className="workCard">
              <div
                className="workImagePlaceholder"
                role="img"
                aria-label="Slika za projekt Glossa-centar će biti dodana"
              >
                <span>Glossa-centar</span>
                <small>TODO: dodati screenshot</small>
              </div>
              <div className="workCardBody">
                <div>
                  <p className="eyebrow">Škola stranih jezika</p>
                  <h3>Glossa-centar</h3>
                </div>
                <p>
                  Kursevi engleskog i njemačkog jezika za djecu i odrasle u
                  Banjoj Luci i Tuzli.
                </p>
                <div className="workLinks">
                  <Link href="/radovi/glossa-centar">O projektu</Link>
                  <a
                    href="https://www.glossacentar.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Živi sajt ↗
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section
          id="usluge"
          className="section servicesSection"
          aria-labelledby="services-title"
        >
          <div className="sectionHeading">
            <p>02</p>
            <h2 id="services-title">Usluge</h2>
          </div>

          <div className="servicesList">
            {services.map(([title, description], index) => (
              <article className="serviceRow" key={title}>
                <span className="serviceNumber">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="kontakt"
          className="section contactSection"
          aria-labelledby="contact-title"
        >
          <div className="sectionHeading">
            <p>03</p>
            <h2 id="contact-title">Kontakt</h2>
          </div>
          <p className="contactLead">Imate brend ili projekat na umu?</p>
          {/* TODO: zamijeniti placeholder stvarnim emailom i dodati telefon ako ga odobriš. */}
          <p className="contactPlaceholder">Email: TODO</p>
          <p className="contactPlaceholder">Telefon: TODO</p>
        </section>
      </main>

      <footer className="siteFooter">
        <Link className="footerBrand" href="/">
          Glasnije®
        </Link>
        <p>© 2026 Glasnije. Sva prava zadržana.</p>
      </footer>
    </>
  );
}
