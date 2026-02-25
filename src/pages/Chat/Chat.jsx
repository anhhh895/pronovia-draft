import { useRef, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { MessageSquare } from 'lucide-react'
import Header from '../../components/Header/Header'
import ConversationSidebar from '../../components/ConversationSidebar/ConversationSidebar'
import ChatBubble from '../../components/ChatBubble/ChatBubble'
import ThinkingIndicator from '../../components/ThinkingIndicator/ThinkingIndicator'
import InputComposer from '../../components/InputComposer/InputComposer'
import useConversationManager from '../../hooks/useConversationManager'
import styles from './Chat.module.css'

export default function Chat() {
    const { scopeId } = useParams()
    const {
        conversations,
        activeConversationId,
        messages,
        isThinking,
        sendMessage,
        createConversation,
        deleteConversation,
        selectConversation
    } = useConversationManager(scopeId)

    const chatEndRef = useRef(null)

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        if (chatEndRef.current) {
            chatEndRef.current.scrollIntoView({ behavior: 'smooth' })
        }
    }, [messages, isThinking])

    const isEmpty = messages.length === 0 && !isThinking

    return (
        <div className={styles.page}>
            <Header scopeId={scopeId} />

            <div className={styles.container}>
                <ConversationSidebar
                    conversations={conversations}
                    activeId={activeConversationId}
                    onSelect={selectConversation}
                    onNew={createConversation}
                    onDelete={deleteConversation}
                />

                <div className={styles.main}>
                    <div className={styles.chatArea}>
                        {isEmpty && (
                            <div className={styles.emptyState}>
                                <div className={styles.emptyIcon}>
                                    <MessageSquare size={36} />
                                </div>
                                <h2 className={styles.emptyTitle}>What can I help you find?</h2>
                                <p className={styles.emptySubtitle}>
                                    Ask a question about your documents or search for specific files.
                                </p>
                                <div className={styles.suggestions}>
                                    <SuggestionChip
                                        text="What are the key quality policies?"
                                        onClick={() => sendMessage('What are the key quality policies?')}
                                    />
                                    <SuggestionChip
                                        text="Find all active specifications"
                                        onClick={() => sendMessage('Find all active specifications')}
                                    />
                                    <SuggestionChip
                                        text="Show supplier qualification documents"
                                        onClick={() => sendMessage('Show supplier qualification documents')}
                                    />
                                </div>
                            </div>
                        )}

                        {!isEmpty && (
                            <div className={styles.messages}>
                                {messages.map((msg) => (
                                    <ChatBubble key={msg.id} message={msg} />
                                ))}
                                {isThinking && <ThinkingIndicator />}
                                <div ref={chatEndRef} />
                            </div>
                        )}
                    </div>

                    <InputComposer
                        onSend={sendMessage}
                        disabled={isThinking}
                    />
                </div>
            </div>
        </div>
    )
}

function SuggestionChip({ text, onClick }) {
    return (
        <button className={styles.suggestion} onClick={onClick}>
            {text}
        </button>
    )
}
