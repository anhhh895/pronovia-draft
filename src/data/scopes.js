import { ShieldCheck, BookOpen, GitBranch } from 'lucide-react'

const scopes = [
    {
        id: 'qms',
        title: 'QMS',
        description: 'QMS relevant documents — quality management standards, audits, and compliance records.',
        icon: ShieldCheck,
        color: '#4F46E5',
    },
    {
        id: 'specs',
        title: 'Specs',
        description: 'Specifications A–Z — technical specifications, requirements, and design documents.',
        icon: BookOpen,
        color: '#0891B2',
    },
    {
        id: 'processes',
        title: 'Processes',
        description: 'Processes relevant to you — workflows, SOPs, and operational procedures.',
        icon: GitBranch,
        color: '#7C3AED',
    },
]

export default scopes
