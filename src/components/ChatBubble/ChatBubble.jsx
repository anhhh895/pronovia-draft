import { Bot, User } from 'lucide-react'
import SourceList from '../SourceList/SourceList'
import DocumentCard from '../DocumentCard/DocumentCard'
import styles from './ChatBubble.module.css'

export default function ChatBubble({ message }) {
    const isUser = message.role === 'user'

    return (
        <div className={`${styles.row} ${isUser ? styles.userRow : styles.aiRow}`}>
            {!isUser && (
                <div className={styles.avatar}>
                    <Bot size={18} />
                </div>
            )}

            <div className={`${styles.bubble} ${isUser ? styles.userBubble : styles.aiBubble}`}>
                {isUser && (
                    <p className={styles.text}>{message.content}</p>
                )}

                {!isUser && message.type === 'text' && (
                    <>
                        <div
                            className={styles.richText}
                            dangerouslySetInnerHTML={{ __html: formatContent(message.content) }}
                        />
                        <SourceList sources={message.sources} />
                    </>
                )}

                {!isUser && message.type === 'documents' && (
                    <>
                        {message.intro && (
                            <p className={styles.intro}>{message.intro}</p>
                        )}
                        <div className={styles.docList}>
                            {message.documents.map((doc) => (
                                <DocumentCard key={doc.id} document={doc} />
                            ))}
                        </div>
                    </>
                )}
            </div>

            {isUser && (
                <div className={`${styles.avatar} ${styles.userAvatar}`}>
                    <User size={18} />
                </div>
            )}
        </div>
    )
}

/**
 * Simple markdown-like formatting for AI text responses.
 * Handles **bold**, bullet points (•), and numbered lists.
 */
function formatContent(text) {
    if (!text) return ''
    return text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\n/g, '<br />')
}
