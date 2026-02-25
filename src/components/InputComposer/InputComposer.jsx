import { useState, useRef, useEffect } from 'react'
import { Send, Mic, RotateCcw } from 'lucide-react'
import styles from './InputComposer.module.css'

export default function InputComposer({ onSend, disabled }) {
    const [text, setText] = useState('')
    const textareaRef = useRef(null)

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto'
            textareaRef.current.style.height =
                Math.min(textareaRef.current.scrollHeight, 140) + 'px'
        }
    }, [text])

    const handleSubmit = () => {
        if (!text.trim() || disabled) return
        onSend(text)
        setText('')
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto'
        }
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSubmit()
        }
    }

    return (
        <div className={styles.wrapper}>
            <div className={styles.composerOuter}>
                <div className={styles.composer}>
                    <textarea
                        ref={textareaRef}
                        className={styles.input}
                        placeholder="Ask about your documents…"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        onKeyDown={handleKeyDown}
                        rows={1}
                        disabled={disabled}
                    />
                    <div className={styles.actions}>
                        <button className={styles.micBtn} title="Voice input (UI only)" disabled>
                            <Mic size={18} />
                        </button>
                        <button
                            className={styles.sendBtn}
                            onClick={handleSubmit}
                            disabled={!text.trim() || disabled}
                            title="Send message"
                        >
                            <Send size={16} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
