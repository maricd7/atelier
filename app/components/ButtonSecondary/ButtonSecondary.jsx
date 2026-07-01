import react from "react";
import styles from "./buttonSecondary.module.css";

const ButtonSecondary = ({ text }) => {
  return <button className={styles.buttonSecondary}>{text}</button>;
};

export default ButtonSecondary;
