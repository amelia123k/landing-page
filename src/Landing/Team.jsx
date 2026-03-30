import styles from "./Team.module.css";
import nabilImage from "../assets/nabil.jpeg";
import ayukImage from "../assets/ayuk.jpeg";
import abbasImage from "../assets/abbas.jpeg";

const team = [
  {
    name: "Arrey Nabil",
    role: "Co-Founder & CTO",
    image: nabilImage,
  },
  {
    name: "Ayuk Amelia",
    role: "Founder & CEO",
    image: ayukImage,
  },
  {
    name: "Etta Abbas",
    role: "Co-Founder & COO",
    image: abbasImage,
  },
];

const Team = () => {
  return (
    <section className={styles.team}>
      <div className={styles.heading}>
        <h2 className={styles.h2}>Our Experts</h2>
        <div className={styles.redline}></div>
        <p className={styles.subtext}>
          Meet the talented individuals <br /> who make our company great.
        </p>
      </div>
      <div className={styles.grid}>
        {team.map((team)=>(
            <div key={team.name} className={styles.card}>
                <img src={team.image} alt={team.name} />
                <div className={styles.info}>
                    <h3 className={styles.name}>{team.name}</h3>
                    <p className={styles.role}>{team.role}</p>
                </div>
            </div>

        )
    )}
      </div>
    </section>
  );
};

export default Team;
