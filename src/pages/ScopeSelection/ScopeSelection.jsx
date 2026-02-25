import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { Sparkles } from 'lucide-react'
import scopes from '../../data/scopes'
import ScopeTile from '../../components/ScopeTile/ScopeTile'
import styles from './ScopeSelection.module.css'

export default function ScopeSelection() {
    const navigate = useNavigate()

    // Auto-redirect if only one scope exists
    useEffect(() => {
        if (scopes.length === 1) {
            navigate(`/chat/${scopes[0].id}`, { replace: true })
        }
    }, [navigate])

    if (scopes.length === 1) return null

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <div className={styles.hero}>
                    <div className={styles.iconWrap}>
                        <Sparkles size={32} />
                    </div>
                    <h1 className={styles.title}>Pronovia</h1>
                    <p className={styles.subtitle}>
                        Select a document scope to start your AI-powered search
                    </p>
                </div>

                <div className={styles.grid}>
                    {scopes.map((scope) => (
                        <ScopeTile
                            key={scope.id}
                            scope={scope}
                            onClick={() => navigate(`/chat/${scope.id}`)}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}
