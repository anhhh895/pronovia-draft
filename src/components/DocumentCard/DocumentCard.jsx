import { FileText, ExternalLink } from 'lucide-react'
import styles from './DocumentCard.module.css'

export default function DocumentCard({ document }) {
    const handleClick = () => {
        window.open(`/document/${document.id}`, '_blank', 'noopener,noreferrer')
    }

    return (
        <article className={styles.card} onClick={handleClick} role="button" tabIndex={0}>
            <div className={styles.thumbnail}>
                <FileText size={24} />
            </div>

            <div className={styles.body}>
                <h4 className={styles.title}>{document.title}</h4>
                <p className={styles.summary}>{document.summary}</p>

                <div className={styles.meta}>
                    <MetaItem label="Area" value={document.area} />
                    <MetaItem label="LoB" value={document.lineOfBusiness} />
                    <MetaItem label="Status" value={document.status} status />
                    <MetaItem label="Version" value={`v${document.version}`} />
                    <MetaItem label="Valid until" value={document.validityDate} />
                </div>

                {document.tags && document.tags.length > 0 && (
                    <div className={styles.tags}>
                        {document.tags.map((tag) => (
                            <span key={tag} className={styles.tag}>{tag}</span>
                        ))}
                    </div>
                )}
            </div>

            <div className={styles.openHint}>
                <ExternalLink size={14} />
            </div>
        </article>
    )
}

function MetaItem({ label, value, status }) {
    return (
        <div className={styles.metaItem}>
            <span className={styles.metaLabel}>{label}</span>
            <span
                className={`${styles.metaValue} ${status ? styles.statusValue : ''}`}
                data-status={status ? value?.toLowerCase?.().replace?.(' ', '-') : undefined}
            >
                {value}
            </span>
        </div>
    )
}
