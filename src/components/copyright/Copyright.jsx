import styles from './copyright.module.css'

export default function Copyright() {
  return (
    <section className={styles.copyright}>
        <div className={styles.copyrightContainer}>
            <small>Copyright &copy; Your Website 2023</small>
        </div>
    </section>
  )
}
