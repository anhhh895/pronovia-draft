import { useParams } from 'react-router-dom'
import { FileText, Eye, Download, Calendar, Building2, Layers, Tag, Hash } from 'lucide-react'
import mockDocuments from '../../data/mockDocuments'
import styles from './DocumentDetail.module.css'

export default function DocumentDetail() {
    const { documentId } = useParams()
    const doc = mockDocuments.find((d) => d.id === documentId)

    if (!doc) {
        return (
            <div className={styles.page}>
                <div className={styles.notFound}>
                    <h2>Document not found</h2>
                    <p>The requested document could not be located.</p>
                </div>
            </div>
        )
    }

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                {/* Top Section */}
                <div className={styles.topSection}>
                    <div className={styles.titleRow}>
                        <div className={styles.titleIcon}>
                            <FileText size={24} />
                        </div>
                        <div>
                            <h1 className={styles.title}>{doc.title}</h1>
                            <p className={styles.summary}>{doc.summary}</p>
                        </div>
                    </div>

                    <div className={styles.metaGrid}>
                        <MetaCard icon={Building2} label="Area" value={doc.area} />
                        <MetaCard icon={Layers} label="Line of Business" value={doc.lineOfBusiness} />
                        <MetaCard icon={Tag} label="Status" value={doc.status} status />
                        <MetaCard icon={Hash} label="Version" value={`v${doc.version}`} />
                        <MetaCard icon={Calendar} label="Valid until" value={doc.validityDate} />
                    </div>

                    {doc.tags && doc.tags.length > 0 && (
                        <div className={styles.tags}>
                            {doc.tags.map((tag) => (
                                <span key={tag} className={styles.tag}>{tag}</span>
                            ))}
                        </div>
                    )}
                </div>

                {/* Document Preview */}
                <div className={styles.previewSection}>
                    <h2 className={styles.sectionTitle}>Document Preview</h2>
                    <div className={styles.pdfPlaceholder}>
                        <FileText size={48} />
                        <p className={styles.placeholderText}>PDF Preview</p>
                        <p className={styles.placeholderSub}>
                            Document viewer would be rendered here
                        </p>
                    </div>
                </div>

                {/* Actions */}
                <div className={styles.actions}>
                    <button className={styles.viewBtn}>
                        <Eye size={16} />
                        View Document
                    </button>
                    <button className={styles.downloadBtn}>
                        <Download size={16} />
                        Download
                    </button>
                </div>
            </div>
        </div>
    )
}

function MetaCard({ icon: Icon, label, value, status }) {
    return (
        <div className={styles.metaCard}>
            <div className={styles.metaCardIcon}>
                <Icon size={16} />
            </div>
            <div>
                <div className={styles.metaLabel}>{label}</div>
                <div
                    className={`${styles.metaValue} ${status ? styles.statusChip : ''}`}
                    data-status={status ? value?.toLowerCase?.().replace?.(/\s/g, '-').replace(/^v/, '') : undefined}
                >
                    {value}
                </div>
            </div>
        </div>
    )
}
