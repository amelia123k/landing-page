import styles from "./Services.module.css";

const Services = () => {
  return (
    <section className={styles.services}>
      <div className={styles.grid}>
        <div className={styles.col}>
          <div className={styles.headingblock}>
            <h2 className={styles.h2}>
    
              We Provide Best <br /> AI Consulting
            </h2>
            <div className={styles.redline}></div>
            <button className={styles.btn}>View all Services</button>
          </div>
          <div className={styles.card}>
            <h3 className={styles.cardtitle}>AI Implementation Stretegy</h3>
            <p className={styles.subtext}>
              Credibly innovate granular internal or organic sources.
            </p>
          </div>
        </div>
        <div className={styles.col}>
          <div className={`${styles.card} ${styles.featured}`}>
            <h3 className={styles.cardtitle}>AI Implementation Stretegy</h3>
            <p className={styles.subtext}>
              Credibly innovate granular internal or organic sources.
            </p>
          </div>
          <div className={styles.card}>
            <h3 className={styles.cardtitle}>AI Implementation Stretegy</h3>
            <p className={styles.subtext}>
              Credibly innovate granular internal or organic sources.
            </p>
          </div>
        </div>
        <div className={styles.col}>
          <div className={`${styles.card} `}>
            <h3 className={styles.cardtitle}>AI Implementation Stretegy</h3>
            <p className={styles.subtext}>
              Credibly innovate granular internal or organic sources.
            </p>
          </div>
          <div className={`${styles.card} ${styles.featured}`}>
            <h3 className={styles.cardtitle}>AI Implementation Stretegy</h3>
            <p className={styles.subtext}>
              Credibly innovate granular internal or organic sources.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
