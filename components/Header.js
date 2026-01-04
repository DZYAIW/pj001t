import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <div className={styles.logo}>
          <Link href="/">
            玩具乐园
          </Link>
        </div>
        <ul className={styles.menu}>
          <li><Link href="/">首页</Link></li>
          <li><Link href="/products">玩具世界</Link></li>
          <li><Link href="/about">关于我们</Link></li>
        </ul>
        <Link href="/products" className={styles.ctaButton}>立即选购!</Link>
      </nav>
    </header>
  );
}
