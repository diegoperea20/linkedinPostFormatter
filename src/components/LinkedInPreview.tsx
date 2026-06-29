'use client'

import { useState } from 'react'
import ViewToggle from './ViewToggle'
import LinkedInPostCard from './LinkedInPostCard'

interface LinkedInPreviewProps {
  text: string
}

export default function LinkedInPreview({ text }: LinkedInPreviewProps) {
  const [view, setView] = useState<'desktop' | 'mobile'>('desktop')

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-[var(--card-border)] bg-[var(--card)] shadow-sm">
      <div className="flex items-center justify-between border-b border-[var(--card-border)] bg-[var(--card-header)] px-4 py-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
          Vista Previa de la Publicación
        </span>
        <ViewToggle view={view} onChange={setView} />
      </div>
      <div className={`flex-1 ${view === 'mobile' ? 'bg-[var(--hover)]' : 'bg-[var(--preview-bg)]'}`}>
        <div className={`flex min-h-[360px] items-start justify-center px-4 py-6 ${view === 'mobile' ? 'pt-8' : ''}`}>
          <LinkedInPostCard text={text} isMobile={view === 'mobile'} />
        </div>
      </div>
    </div>
  )
}
