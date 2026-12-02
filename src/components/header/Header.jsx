import styles from "./header.module.css";

function Header(){

    return <section className={styles.headerSection}>
            <div className={styles.containerContent}>
                <a href="./../../App.jsx" className={styles.navbarBrand}>start bootstrap</a>
                <nav> 
                    <ul className={styles.navUl}>
                        <li>
                            <a href="#">portfolio</a>
                        </li>
                        <li>
                            <a href="#">about</a>
                        </li>
                        <li>
                            <a href="#">contact</a>
                        </li>
                    </ul>
                </nav>
            </div>
        </section>
}

export default Header;