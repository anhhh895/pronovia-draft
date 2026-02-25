import styles from './ScopeTile.module.css'

export default function ScopeTile({ scope, onClick }) {
    const Icon = scope.icon

    return (
        <button
            className={styles.tile}
            onClick={onClick}
            style={{ '--scope-color': scope.color }}
        >
            <div className={styles.iconWrap}>
                <Icon size={28} />
            </div>
            <h3 className={styles.title}>{scope.title}</h3>
            <p className={styles.description}>{scope.description}</p>
        </button>
    )
}
