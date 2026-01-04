
import styles from './page.module.css';

export default function ProductsPage() {
    const products = [
        { id: 1, name: '超级积木', price: '¥99' },
        { id: 2, name: '快乐小熊', price: '¥129' },
        { id: 3, name: '飞天火箭', price: '¥199' },
        { id: 4, name: '神奇画板', price: '¥59' },
    ];

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>我们的玩具世界</h1>
            <div className={styles.grid}>
                {products.map((product) => (
                    <div key={product.id} className={styles.card}>
                        <h2 className={styles.productName}>{product.name}</h2>
                        <p className={styles.price}>{product.price}</p>
                        <p>更多详情即将推出...</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
