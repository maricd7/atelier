import React from "react";
import styles from "./heading.module.css";

const Heading = () => {
  return (
    <h1 className={styles.heading}>
      Gradimo <span className={styles.highlight}>brendove</span> koji se pamte.
    </h1>
  );
};

export default Heading;
