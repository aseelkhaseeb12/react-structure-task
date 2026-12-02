import styles from "./hero.module.css";
import avatarImage from "./../../assets/avataaars.svg"
import starImage from "./../../assets/star.webp"

function Hero(){

    return <section className={styles.heroSection}>
                <div className={styles.heroContainer}>
                    <img className={styles.heroImage} src={avatarImage} alt="Avatar Image" />
                    <h1 className={styles.heroHeading}>Start Bootstrap</h1>
                    <div className={styles.dividerCustom}>
                        <div className={styles.dividerCustomLine}></div>
                        <div className={styles.dividerCustomIcon}>
                            <img src={starImage} alt="Star Image" />
                        </div>
                        <div className={styles.dividerCustomLine}></div>
                    </div>
                    <p className={styles.subHeading}>Graphic Artist - Web Designer - Illustrator</p>
                </div>
            </section>
}

export default Hero;
