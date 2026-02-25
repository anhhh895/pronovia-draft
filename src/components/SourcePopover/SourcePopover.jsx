import { useEffect, useRef } from 'react'
import { X, ExternalLink } from 'lucide-react'
import mockDocuments from '../../data/mockDocuments'
import styles from './SourcePopover.module.css'

export default function SourcePopover({ source, anchor, onClose }) {
    const popoverRef = useRef(null)
    const doc = mockDocuments.find((d) => d.id === source.documentId)

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (popoverRef.current && !popoverRef.current.contains(e.target)) {
                onClose()
            }
        }
        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose()
        }
        document.addEventListener('mousedown', handleClickOutside)
        document.addEventListener('keydown', handleEscape)
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
            document.removeEventListener('keydown', handleEscape)
        }
    }, [onClose])

    const handleOpenDocument = () => {
        if (doc) {
            window.open(`/document/${doc.id}`, '_blank', 'noopener,noreferrer')
        }
    }

    if (!doc) return null

    return (
        <div className={styles.overlay}>
            <div ref={popoverRef} className={styles.popover}>
                <div className={styles.popoverHeader}>
                    <h4 className={styles.title}>{doc.title}</h4>
                    <button className={styles.closeBtn} onClick={onClose}>
                        <X size={16} />
                    </button>
                </div>

                <div className={styles.meta}>
                    <div className={styles.metaRow}>
                        <span className={styles.metaLabel}>Area</span>
                        <span className={styles.metaValue}>{doc.area}</span>
                    </div>
                    <div className={styles.metaRow}>
                        <span className={styles.metaLabel}>Status</span>
                        <span className={`${styles.metaValue} ${styles.statusChip}`} data-status={doc.status.toLowerCase().replace(' ', '-')}>
                            {doc.status}
                        </span>
                    </div>
                    <div className={styles.metaRow}>
                        <span className={styles.metaLabel}>Version</span>
                        <span className={styles.metaValue}>v{doc.version}</span>
                    </div>
                </div>

                <button className={styles.openBtn} onClick={handleOpenDocument}>
                    <ExternalLink size={14} />
                    Open Document
                </button>
            </div>
        </div>
    )
}
