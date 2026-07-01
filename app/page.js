import styles from "./page.module.css";
import Heading from "./components/Heading/Heading";
import Paragraph from "./components/Paragraph/Paragraph";
import ButtonPrimary from "./components/ButtonPrimary/ButtonPrimary";
import ButtonSecondary from "./components/ButtonSecondary/ButtonSecondary";
import Projects from "./components/Projects/Projects";
import LandingTestimonial from "./components/Testimonial/LandingTestimonial";

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.heroContent}>
        <div className={styles.headingcontent}>
          <Heading />
          <Paragraph />
        </div>
        <div className={styles.buttonGroup}>
          <ButtonPrimary text="Zakažite besplatnu konsultaciju" />
          <ButtonSecondary text="Pogledajte rezultate" />
        </div>
      </div>

      <LandingTestimonial />

      <div className={styles.sectionDivider} />
      <Projects />
    </div>
  );
}
