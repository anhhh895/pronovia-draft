import styles from './ThinkingIndicator.module.css'

export default function ThinkingIndicator() {
    return (
        <div className={styles.wrapper}>
            <div className={styles.bubble}>
                <div className={styles.dots}>
                    <span className={styles.dot} />
                    <span className={styles.dot} />
                    <span className={styles.dot} />
                </div>
            </div>
        </div>
    )
}
