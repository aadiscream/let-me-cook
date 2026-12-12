import React from "react";
import styles from "./Header.module.css";
const Header = () => {
  return (
    <div className={styles.header}>
      <h2 className={styles.logo}>Aditya</h2>
      <button>Login</button>
    </div>
  );
};

export default Header;
