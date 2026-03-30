import styles from "./About.module.css";
import peopleImage from "../assets/people.jpeg";

const About = () => {
  return (
    <section className={styles.about}>
      <div className={styles.imgwrap}>
        <img src={peopleImage} alt="About us" className={styles.img} />
      </div>
      <div className={styles.content}>
        <h2 className={styles.h2}>About Us</h2>
        <div className={styles.redline}></div>
        <p className={styles.subtext}>
          We bring expertise in AI consulting to help businesses leverage
          intelligent solutions with confidence and achieve their goals.
        </p>
        <button className={styles.btn}>Get a Quote</button>
      </div>
    </section>
  );
};

export default About;
