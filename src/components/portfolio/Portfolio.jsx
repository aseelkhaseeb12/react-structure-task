import styles from "./portfolio.module.css"
import cabin from "./../../assets/portfolio/cabin.png"
import cake from "./../../assets/portfolio/cake.png"
import circus from "./../../assets/portfolio/circus.png"
import game from "./../../assets/portfolio/game.png"
import safe from "./../../assets/portfolio/safe.png"
import submarine from "./../../assets/portfolio/submarine.png"

export default function Portfolio(){

    return (
        <section className={styles.portSection}>
                <div className={styles.portContainer}>
                    <h2 className={styles.portHeading}>portfolio</h2>
                    <div className={styles.dividerCustom}>
                        <div className={styles.dividerCustomLine}></div>
                        <div className={styles.dividerCustomIcon}>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                <path fill="#2c3e50" d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z"/>
                            </svg>
                        </div>
                        <div className={styles.dividerCustomLine}></div>
                    </div>
                    <div className={styles.protImages}>
                        <div className={styles.imageParent}>
                            <img src={cabin} alt="cabin image" />
                        </div>
                        <div className={styles.imageParent}>
                            <img src={cake} alt="cabin image" />
                        </div>
                        <div className={styles.imageParent}>
                            <img src={circus} alt="cabin image" />
                        </div>
                        <div className={styles.imageParent}>
                            <img src={game} alt="cabin image" />
                        </div>
                        <div className={styles.imageParent}>
                            <img src={safe} alt="cabin image" />
                        </div>
                        <div className={styles.imageParent}>
                            <img src={submarine} alt="cabin image" />
                        </div>
                    </div>
                </div>
            </section>
    )
}
