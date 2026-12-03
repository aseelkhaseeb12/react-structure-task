import styles from "./about.module.css";

export default function About() {
  return (
    <section className={styles.aboutSection}>
                    <div className={styles.aboutContainer}>
                        <h2 className={styles.aboutHeading}>about</h2>
                        <div className={styles.dividerCustom}>
                            <div className={styles.dividerCustomLine}></div>
                            <div className={styles.dividerCustomIcon}>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                    <path fill="#fff" d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z"/>
                                </svg>
                            </div>
                            <div className={styles.dividerCustomLine}></div>
                        </div>
                        <div className={styles.aboutDiscription}>
                            <div className={styles.firstDiscription}>
                                <p className={styles.lead}>Freelancer is a free bootstrap theme created by Start Bootstrap. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
                            </div>
                            <div className={styles.secondDiscription}>
                                <p className={styles.lead}>You can create your own custom avatar for the masthead, change the icon in the dividers, and add your email address to the contact form to make it fully functional!</p>
                            </div>
                        </div>
                    </div>
                </section>
  )
}
