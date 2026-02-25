import { useState } from 'react'
import { BookOpen } from 'lucide-react'
import SourcePopover from '../SourcePopover/SourcePopover'
import styles from './SourceList.module.css'

export default function SourceList({ sources }) {
    const [activeSource, setActiveSource] = useState(null)
    const [popoverAnchor, setPopoverAnchor] = useState(null)

    if (!sources || sources.length === 0) return null

    const handleSourceClick = (source, e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        setPopoverAnchor({ top: rect.top, left: rect.left, width: rect.width })
        setActiveSource(source)
    }

    const handleClose = () => {
        setActiveSource(null)
        setPopoverAnchor(null)
    }

    return (
        <div className={styles.wrapper}>
            <h4 className={styles.heading}>
                <BookOpen size={14} />
                Sources
            </h4>
            <ol className={styles.list}>
                {sources.map((source, index) => (
                    <li key={source.id || index}>
                        <button
                            className={styles.sourceBtn}
                            onClick={(e) => handleSourceClick(source, e)}
                        >
                            {source.label}
                        </button>
                    </li>
                ))}
            </ol>

            {activeSource && (
                <SourcePopover
                    source={activeSource}
                    anchor={popoverAnchor}
                    onClose={handleClose}
                />
            )}
        </div>
    )
}
