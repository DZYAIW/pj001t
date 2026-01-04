
import styles from './page.module.css';

export default function AboutPage() {
    return (
        <div className={styles.container}>
            <h1 className={styles.title}>关于我们</h1>
            <div className={styles.content}>
                <div className={styles.story}>
                    <p>
                        欢迎来到玩具乐园！我们是一群长不大的孩子，致力于为全世界的小朋友创造最快乐的童年回忆。
                    </p>
                </div>
                <p>
                    我们的使命：让每一个玩具都充满魔力，让每一次玩耍都成为探险。
                </p>
            </div>
        </div>
    );
}
