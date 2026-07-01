import React from "react";
import { ArrowRight } from "lucide-react";
import styles from "./button.module.css";

const ButtonPrimary = ({ text }) => {
  return (
    <button className={styles.buttonPrimary}>
      {text}
      <ArrowRight size={18} className={styles.icon} />
    </button>
  );
};

export default ButtonPrimary;
