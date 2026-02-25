import { useState, useCallback, useRef, useEffect } from 'react'
import { getMockResponse, resetResponseCounters } from '../data/mockResponses'

/**
 * Custom hook managing multiple conversations per scope.
 * 
 * State shape:
 * {
 *   conversations: { [scopeId]: [ { id, title, messages: [], timestamp } ] },
 *   activeConversationByScope: { [scopeId]: conversationId }
 * }
 */
export default function useConversationManager(scopeId) {
    // Initialize state from localStorage or defaults
    const [state, setState] = useState(() => {
        const saved = localStorage.getItem('pronovia_chats')
        if (saved) {
            try {
                return JSON.parse(saved)
            } catch (e) {
                console.error('Failed to parse saved chats', e)
            }
        }
        return {
            conversations: {},
            activeConversationByScope: {}
        }
    })

    const [isThinking, setIsThinking] = useState(false)
    const timeoutRef = useRef(null)

    // Persist state to localStorage
    useEffect(() => {
        localStorage.setItem('pronovia_chats', JSON.stringify(state))
    }, [state])

    // Get current scope's conversations and active ID
    const scopeConversations = state.conversations[scopeId] || []
    const activeId = state.activeConversationByScope[scopeId]

    // Find active conversation object
    const activeConversation = scopeConversations.find(c => c.id === activeId) || null

    // Auto-create a conversation if none exists for this scope
    useEffect(() => {
        if (scopeConversations.length === 0) {
            createConversation()
        }
    }, [scopeId, scopeConversations.length])

    const createConversation = useCallback(() => {
        const newId = `conv-${Date.now()}`
        const newConv = {
            id: newId,
            title: 'New Chat',
            messages: [],
            timestamp: new Date()
        }

        setState(prev => ({
            ...prev,
            conversations: {
                ...prev.conversations,
                [scopeId]: [newConv, ...(prev.conversations[scopeId] || [])]
            },
            activeConversationByScope: {
                ...prev.activeConversationByScope,
                [scopeId]: newId
            }
        }))

        resetResponseCounters()
        return newId
    }, [scopeId])

    const selectConversation = useCallback((id) => {
        setState(prev => ({
            ...prev,
            activeConversationByScope: {
                ...prev.activeConversationByScope,
                [scopeId]: id
            }
        }))
    }, [scopeId])

    const deleteConversation = useCallback((id) => {
        setState(prev => {
            const currentScopeConvs = prev.conversations[scopeId] || []
            const updatedConvs = currentScopeConvs.filter(c => c.id !== id)

            let newActiveId = prev.activeConversationByScope[scopeId]

            if (newActiveId === id) {
                newActiveId = updatedConvs.length > 0 ? updatedConvs[0].id : null
            }

            const newState = {
                ...prev,
                conversations: {
                    ...prev.conversations,
                    [scopeId]: updatedConvs
                },
                activeConversationByScope: {
                    ...prev.activeConversationByScope,
                    [scopeId]: newActiveId
                }
            }

            // If no conversations left, useEffect will trigger creation
            return newState
        })
    }, [scopeId])

    const sendMessage = useCallback((text) => {
        if (!text.trim() || isThinking || !activeId) return

        const userMessage = {
            id: `msg-${Date.now()}`,
            role: 'user',
            type: 'text',
            content: text.trim(),
            timestamp: new Date(),
        }

        // Update active conversation with user message
        setState(prev => {
            const scopeConvs = [...(prev.conversations[scopeId] || [])]
            const convIndex = scopeConvs.findIndex(c => c.id === activeId)

            if (convIndex === -1) return prev

            const conv = { ...scopeConvs[convIndex] }
            conv.messages = [...conv.messages, userMessage]

            // Auto-set title from first user message
            if (conv.messages.filter(m => m.role === 'user').length === 1) {
                const title = text.trim().slice(0, 40) + (text.trim().length > 40 ? '...' : '')
                conv.title = title
            }

            scopeConvs[convIndex] = conv

            return {
                ...prev,
                conversations: {
                    ...prev.conversations,
                    [scopeId]: scopeConvs
                }
            }
        })

        setIsThinking(true)

        // Simulate AI response
        timeoutRef.current = setTimeout(() => {
            const mockResponse = getMockResponse(text)

            const aiMessage = {
                id: `msg-${Date.now()}`,
                role: 'ai',
                type: mockResponse.type,
                content: mockResponse.content || '',
                sources: mockResponse.sources || [],
                documents: mockResponse.documents || [],
                intro: mockResponse.intro || '',
                timestamp: new Date(),
            }

            setState(prev => {
                const scopeConvs = [...(prev.conversations[scopeId] || [])]
                const convIndex = scopeConvs.findIndex(c => c.id === activeId)

                if (convIndex === -1) return prev

                const conv = { ...scopeConvs[convIndex] }
                conv.messages = [...conv.messages, aiMessage]
                scopeConvs[convIndex] = conv

                return {
                    ...prev,
                    conversations: {
                        ...prev.conversations,
                        [scopeId]: scopeConvs
                    }
                }
            })

            setIsThinking(false)
        }, 1500)
    }, [activeId, isThinking, scopeId])

    return {
        conversations: scopeConversations,
        activeConversationId: activeId,
        messages: activeConversation?.messages || [],
        isThinking,
        sendMessage,
        createConversation,
        deleteConversation,
        selectConversation
    }
}
