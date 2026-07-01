import react from "react";
import styles from "./Nav.module.css";
const Nav = () => {
  return (
    <nav className={styles.nav}>
      <h3 className={styles.logo}>Atelier Memo</h3>
      <ul className={styles.navLinks}>
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
    </nav>
  );
};

export default Nav;
