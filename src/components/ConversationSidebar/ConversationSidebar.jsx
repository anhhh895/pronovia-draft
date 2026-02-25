import { Plus, Trash2, MessageSquare } from 'lucide-react'
import styles from './ConversationSidebar.module.css'

export default function ConversationSidebar({
    conversations,
    activeId,
    onSelect,
    onNew,
    onDelete
}) {
    return (
        <aside className={styles.sidebar}>
            <button className={styles.newChatBtn} onClick={onNew}>
                <Plus size={18} />
                <span>New Chat</span>
            </button>

            <div className={styles.list}>
                {conversations.length === 0 ? (
                    <div className={styles.empty}>No conversations yet</div>
                ) : (
                    conversations.map((conv) => (
                        <div
                            key={conv.id}
                            className={`${styles.item} ${activeId === conv.id ? styles.active : ''}`}
                            onClick={() => onSelect(conv.id)}
                        >
                            <MessageSquare size={16} className={styles.icon} />
                            <span className={styles.title}>{conv.title}</span>
                            <button
                                className={styles.deleteBtn}
                                onClick={(e) => {
                                    e.stopPropagation()
                                    onDelete(conv.id)
                                }}
                                title="Delete conversation"
                            >
                                <Trash2 size={14} />
                            </button>
                        </div>
                    ))
                )}
            </div>
        </aside>
    )
}
