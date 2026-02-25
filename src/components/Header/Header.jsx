import { Link, useLocation } from 'react-router-dom'
import { Sparkles, ArrowLeft } from 'lucide-react'
import scopes from '../../data/scopes'
import styles from './Header.module.css'

export default function Header({ scopeId }) {
    const location = useLocation()
    const isChat = location.pathname.startsWith('/chat')
    const scope = scopeId ? scopes.find((s) => s.id === scopeId) : null

    return (
        <header className={styles.header}>
            <div className={styles.left}>
                {isChat && (
                    <Link to="/" className={styles.backBtn} title="Back to scopes">
                        <ArrowLeft size={18} />
                    </Link>
                )}
                <Link to="/" className={styles.logo}>
                    <Sparkles size={20} className={styles.logoIcon} />
                    <span className={styles.logoText}>Pronovia</span>
                </Link>
            </div>
            <div className={styles.right}>
                {scope && (
                    <div className={styles.scopeBadge} style={{ '--scope-color': scope.color }}>
                        <scope.icon size={14} />
                        <span>{scope.title}</span>
                    </div>
                )}
            </div>
        </header>
    )
}
