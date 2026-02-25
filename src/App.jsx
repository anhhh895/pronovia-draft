import { Routes, Route } from 'react-router-dom'
import ScopeSelection from './pages/ScopeSelection/ScopeSelection'
import Chat from './pages/Chat/Chat'
import DocumentDetail from './pages/DocumentDetail/DocumentDetail'

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<ScopeSelection />} />
            <Route path="/chat/:scopeId" element={<Chat />} />
            <Route path="/document/:documentId" element={<DocumentDetail />} />
        </Routes>
    )
}
