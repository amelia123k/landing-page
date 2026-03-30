import styles from "./Hero.module.css";

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <h1 className={styles.h1}>
          AI Consulting
          <br />
          Services
        </h1>

        <div className={styles.redline}></div>

        <p className={styles.subtext}>
          We provide expert AI consulting services to help businesses leverage
          intelligent solutions with confidence.
        </p>

        <button className={styles.btn}>Get a Quote</button>
      </div>
    </section>
  );
};

export default Hero;
