import styles from "../styles/Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.header}>
      <div className={styles['logo-left']}>
        <img src="/ecom logo.jpg" alt="Logo" className={styles['logo-img']} />
      </div>

      <div className={styles['middle-section']}>
        <div className={styles['logo-center']}>LOGO</div>
        
        <div className={styles.nav}>
          <ul>
            <li><a href="#">SHOP</a></li>
            <li><a href="#">SKILLS</a></li>
            <li><a href="#">STORIES</a></li>
            <li><a href="#">ABOUT</a></li>
            <li><a href="#">CONTACT US</a></li>
          </ul>
        </div>
      </div>

      <div className={styles['right-icons']}>
        <span role="img" aria-label="search">🔍</span>
        <span role="img" aria-label="heart">❤️</span>
        <span role="img" aria-label="cart">🛒</span>
        <span role="img" aria-label="user">👤</span>
        <select className={styles['language-selector']}>
          <option>ENG</option>
          <option>HIN</option>
        </select>
      </div>
    </nav>
  );
}
