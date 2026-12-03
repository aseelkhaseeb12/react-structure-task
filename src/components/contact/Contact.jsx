import styles from './contact.module.css'

export default function Contact() {
  return (
    <section className={styles.contactSection}>
        <div className={styles.contactContainer}>
            <h2 className={styles.contactHeading}>contact me</h2>
            <div className={styles.dividerCustom}>
                <div className={styles.dividerCustomLine}></div>
                <div className={styles.dividerCustomIcon}>
                    <svg aria-hidden="true" focusable="false" data-prefix="fas" data-icon="star" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" data-fa-i2svg="">
                        <path fill="#2c3e50" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"></path>
                    </svg>
                </div>
                <div className={styles.dividerCustomLine}></div>
            </div>
            <div className={styles.contactRow}>
                <div className={styles.contactCol}>
                    <form>
                        <div className={styles.formFloating}>
                            <input className={styles.formControl} type="text" name="fullname" id="fullname" />
                            <label htmlFor="fullname">Full name</label>
                        </div>
                        <div className={styles.formFloating}>
                            <input className={styles.formControl} type="email" name="email" id="email" />
                            <label htmlFor="email">Email address</label>
                        </div>
                        <div className={styles.formFloating}>
                            <input className={styles.formControl} type="tel" name="phone" id="phone" />
                            <label htmlFor="phone">Phone number</label>
                        </div>    
                        <div className={styles.formFloating}>
                            <textarea className={styles.formControl} name="message" id="message"></textarea>
                            <label htmlFor="message">Message</label>
                        </div>
                        <button className={styles.formBtn} id="submitButton" type="submit">Send</button>
                    </form>
                </div>
            </div>
        </div>
    </section>
  )
}
