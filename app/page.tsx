import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <Header />

      <main className={styles.main}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>活在当下 pj001t，<br /><span className={styles.highlight}>找寻挑战！</span></h1>
            <p className={styles.heroSubtitle}>
              探索一个充满想象力与乐趣的世界，我们提供安全、多彩且富有创意的玩具。
            </p>
            <div className={styles.heroButtons}>
              <Link href="/products" className={styles.primaryButton}>探索玩具</Link>
              <Link href="/about" className={styles.secondaryButton}>品牌故事</Link>
            </div>
          </div>
          <div className={styles.heroImage}>
            {/* Placeholder for Hero Image - In real app, this would be an <img> or <Image> */}
            <div className={styles.imagePlaceholder}>🎈🧸🚂</div>
          </div>
        </section>

        {/* Featured Products */}
        <section className={styles.featured}>
          <h2 className={styles.sectionTitle}>精选推荐</h2>
          <div className={styles.productGrid}>
            {[1, 2, 3].map((item) => (
              <div key={item} className={styles.productCard}>
                <div className={styles.cardImage}>🚀</div>
                <h3 className={styles.productName}>超级火箭 {item}号</h3>
                <p className={styles.productPrice}>¥199.00</p>
                <button className={styles.addButton}>加入购物车</button>
              </div>
            ))}
          </div>
        </section>

        {/* About Teaser */}
        <section className={styles.aboutTeaser}>
          <h2 className={styles.sectionTitle}>为什么选择我们？</h2>
          <div className={styles.features}>
            <div className={styles.featureItem}>
              <span>🛡️</span>
              <h3>安全无毒</h3>
            </div>
            <div className={styles.featureItem}>
              <span>🎨</span>
              <h3>创意设计</h3>
            </div>
            <div className={styles.featureItem}>
              <span>♻️</span>
              <h3>环保材质</h3>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
