import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.waveLayer}></div>
      <div className={styles.content}>
        <div className={styles.section}>
          <h3 className={styles.heading}>玩具乐园</h3>
          <p>
            为全世界的孩子带来欢乐和想象力。
          </p>
        </div>
        <div className={styles.section}>
          <h4 className={styles.subHeading}>快速链接</h4>
          <ul className={styles.list}>
            <li><Link href="/">首页</Link></li>
            <li><Link href="/products">玩具世界</Link></li>
            <li><Link href="/about">关于我们</Link></li>
          </ul>
        </div>
        <div className={styles.section}>
          <h4 className={styles.subHeading}>联系我们</h4>
          <p>邮箱: hello@toyland.com</p>
          <p>电话: 123-456-7890</p>
        </div>
      </div>
      <div className={styles.copyright}>
        &copy; {new Date().getFullYear()} 玩具乐园有限公司. 保留所有权利.
      </div>
    </footer>
  );
}
