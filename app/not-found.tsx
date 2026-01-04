
import Link from 'next/link';
import styles from './not-found.module.css';

export default function NotFound() {
    return (
        <div className={styles.container}>
            <h1 className={styles.title}>404</h1>
            <h2 className={styles.subtitle}>哎呀！玩具走丢了？</h2>
            <p className={styles.description}>
                我们找不到你要找的那一页。它可能躲在床底下，或者被顽皮的玩偶带去冒险了！
            </p>
            <Link href="/" className={styles.button}>
                返回首页
            </Link>
        </div>
    );
}
