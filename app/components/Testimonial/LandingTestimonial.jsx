"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Sparkles, Quote } from "lucide-react";
import styles from "../../page.module.css";

const testimonials = [
  {
    quote:
      "Rad sa Atelier Memo je naš vizuelni identitet pretvorio u nešto bezvremenski elegantno.",
    name: "Ana Jovanović",
    title: "Kreativni direktor, Vesper Studio",
  },
  {
    quote:
      "Ova saradnja je našem brendu dala tihu sigurnost koja deluje luksuzno bez forsiranja.",
    name: "Marko Kovač",
    title: "Osnivač, Atelier Noir",
  },
  {
    quote:
      "Svaki detalj je promišljen, smiren i premium — redak spoj koji je podigao našu prezentaciju.",
    name: "Lena Milić",
    title: "Brand strateg, House Eleven",
  },
  {
    quote:
      "Suptilan identitetski sistem koji i dalje deluje bogato; izvedba je bila precizna i svedena.",
    name: "Ivan Novak",
    title: "CEO, Oblique Studio",
  },
];

export default function LandingTestimonial() {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const cards = gsap.utils.toArray(`.${styles.testimonialItem}`);

    gsap.fromTo(
      cards,
      {
        opacity: 0,
        y: 18,
        scale: 0.98,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.08,
        delay: 0.2,
      },
    );

    // keep your infinite scroll
    gsap.set(track, { x: 0 });

    const tween = gsap.to(track, {
      xPercent: -50,
      duration: 28,
      ease: "none",
      repeat: -1,
    });

    return () => tween.kill();
  }, []);

  return (
    <section className={styles.testimonial}>
      {/* HEADER */}
      <div className={styles.testimonialHeader}>
        <Sparkles size={14} />
        <span>Iskustva klijenata</span>
      </div>

      {/* TRACK */}
      <div className={styles.testimonialTrackWrapper}>
        <div ref={trackRef} className={styles.testimonialTrack}>
          {[...testimonials, ...testimonials].map((item, index) => (
            <div
              key={index}
              className={`${styles.testimonialItem} ${
                index % 2 === 0 ? styles.tiltUp : styles.tiltDown
              }`}
            >
              <div className={styles.quoteIconWrap}>
                <Quote size={18} />
              </div>

              <p className={styles.testimonialQuote}>{item.quote}</p>

              <div className={styles.testimonialMeta}>
                <span className={styles.testimonialName}>{item.name}</span>
                <span className={styles.testimonialTitle}>{item.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
