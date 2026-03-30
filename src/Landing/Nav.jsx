import styles from "./Nav.module.css";

const links = ["Home", "About", "Services", "Team", "Testimonials", "Contact"];

const Nav = () => {
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>
        AI <span className={styles.logoAccent}>Consult</span>
      </div>
      <ul className={styles.navlinks}>
        {links.map((links) => (
          <li key={links}>
            <a href="#" className={styles.navlink}>
              {links}
            </a>
          </li>
        ))}
      </ul>
      <button className={styles.navbtn}>Get a Quote</button>
    </nav>
  );
};
export default Nav;
