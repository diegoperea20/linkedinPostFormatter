'use client'

import { useState } from 'react'
import Image from 'next/image'

interface LinkedInPostCardProps {
  text: string
  isMobile: boolean
}

const PREVIEW_LIMIT = 230

export default function LinkedInPostCard({ text, isMobile }: LinkedInPostCardProps) {
  const [expanded, setExpanded] = useState(false)
  const hasContent = text.length > 0

  const previewText = expanded ? text : text.slice(0, PREVIEW_LIMIT)
  const showMoreBtn = text.length > PREVIEW_LIMIT

  return (
    <div
      id="post"
      style={{ fontFamily: "'Inter', 'Segoe UI', 'Noto Sans', 'Roboto', Arial, sans-serif" }}
      className={`mx-auto bg-[var(--card)] ${isMobile ? 'w-[390px] rounded-2xl border border-[var(--card-border)] shadow-lg' : 'w-full max-w-[552px] rounded-lg border border-[var(--card-border)] shadow-sm'}`}
    >
      <div className="flex items-start gap-3 px-4 pt-4 pb-1">
        <Image src="https://avatars.githubusercontent.com/u/107358939?v=4" alt="Avatar" width={48} height={48} className="w-12 h-12 rounded-full flex-shrink-0" />
        <div className="min-w-0 flex-1">
          <div className="text-sm font-semibold text-[var(--text)] leading-tight">
            Diego Ivan Perea Montealegre
            <svg className="ml-0.5 h-3 w-3 inline align-middle text-[#0A66C2]" viewBox="0 0 16 16" fill="currentColor">
              <path d="M12.013 2.087a1.5 1.5 0 0 1 2.172 1.97l-.086.116-7.5 9a1.5 1.5 0 0 1-2.173.1l-.087-.1-4-5a1.5 1.5 0 0 1 2.173-2.06l.087.1 3.362 4.17 6.14-7.37-.088.074z" />
            </svg>
          </div>
          <div className="text-xs leading-tight text-[var(--text-muted)] mt-0.5">
            Artificial Intelligence Specialist | Mechatronic Engineer | Full Stack Developer ✨
          </div>
          <div className="flex items-center gap-1 text-xs text-[var(--text-muted)] mt-0.5">
            <span>9h</span>
            <span>•</span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="h-3.5 w-3.5 opacity-60">
              <path d="M8 1a7 7 0 107 7 7 7 0 00-7-7zM3 8a5 5 0 011-3l.55.55A1.5 1.5 0 015 6.62v1.07a.75.75 0 00.22.53l.56.56a.75.75 0 00.53.22H7v.69a.75.75 0 00.22.53l.56.56a.75.75 0 01.22.53V13a5 5 0 01-5-5zm6.24 4.83l2-2.46a.75.75 0 00.09-.8l-.58-1.16A.76.76 0 0010 8H7v-.19a.51.51 0 01.28-.45l.38-.19a.74.74 0 01.68 0L9 7.5l.38-.7a1 1 0 00.12-.48v-.85a.78.78 0 01.21-.53l1.07-1.09a5 5 0 01-1.54 9z" />
            </svg>
          </div>
        </div>
        <button type="button" className="flex-shrink-0 rounded-full p-1 text-[var(--text-muted)] hover:bg-[var(--hover)]">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 16a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm0-6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm0 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
          </svg>
        </button>
      </div>

      <div className="px-4 pb-1">
        {hasContent ? (
          <div>
            <div
              className="text-[14px] text-[var(--text)] whitespace-pre-wrap"
              style={{ lineHeight: 1.4, wordBreak: 'break-word' }}
            >
              {previewText}{showMoreBtn && !expanded ? '...' : ''}
            </div>
            {showMoreBtn && (
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="block text-sm font-semibold text-[var(--text-muted)] hover:text-[var(--text)] mt-0.5"
              >
                {expanded ? 'ver menos' : '...ver más'}
              </button>
            )}
          </div>
        ) : (
          <div
            className="text-[14px] text-[var(--text-muted)] italic"
            style={{ lineHeight: 1.4 }}
          >
            Tu publicación se verá así...
          </div>
        )}
      </div>

      <div className="opacity-40">
        <div className="flex items-center justify-between px-4 pt-3 pb-2 text-xs text-[var(--text-muted)]">
          <div className="flex items-center gap-1">
            <svg width="16" height="16" xmlns="http://www.w3.org/2000/svg">
              <g fill="none" fillRule="evenodd">
                <rect width="16" height="16" rx="8" />
                <circle fill="#1485BD" cx="8" cy="8" r="7" />
                <path d="M11.93 7.25h-.55c-.05 0-.15-.19-.4-.46-.37-.4-.78-.91-1.07-1.19a7.18 7.18 0 0 1-1.73-2.24c-.24-.51-.26-.74-.75-.74a.77.77 0 0 0-.67.81c0 .14.07.63.1.8a7.62 7.62 0 0 0 1 2.2h.54-4.28a.87.87 0 0 0-.88.94.91.91 0 0 0 .93.85h.16a.78.78 0 0 0-.76.8.81.81 0 0 0 .74.8.8.8 0 0 0 .33 1.42.79.79 0 0 0-.09.55.86.86 0 0 0 .85.63h2.29c.3 0 .599-.038.89-.11l1.42-.42h1.9c1.02-.04 1.29-4.64.03-4.64z" fill="#E6F7FF" />
                <path d="M7.43 6.43H4.11a.88.88 0 0 0-.88 1 .91.91 0 0 0 .93.84h.16a.78.78 0 0 0-.76.8.83.83 0 0 0 .74.81.81.81 0 0 0-.31.63.82.82 0 0 0 .65.8.81.81 0 0 0-.09.56.86.86 0 0 0 .85.62h2.29c.3 0 .599-.038.89-.11l1.42-.47h1.9c1 0 1.27-4.64 0-4.64a5 5 0 0 1-.55 0c-.05 0-.15-.19-.4-.46-.37-.4-.78-.91-1.07-1.19a7.18 7.18 0 0 1-1.7-2.25 2 2 0 0 0-.32-.52.83.83 0 0 0-1.16.09 1.39 1.39 0 0 0-.25.38 1.49 1.49 0 0 0-.09.3 2.38 2.38 0 0 0 .07.84c.064.288.155.569.27.84.188.353.41.688.66 1a.18.18 0 0 1 .07.08" stroke="#004B7C" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </svg>
            <span>94</span>
          </div>
          <div>50 comentarios • 4 compartidos</div>
        </div>

        <div className="mx-4 border-t border-[var(--card-border)]" />

        <div className="flex items-center justify-between px-2 py-0.5">
          {[
            { label: 'Me gusta', d: 'M19.5 11l-3.9-3.9c-.8-.8-1.3-1.7-1.7-2.7l-.5-1.5C13 1.8 11.9 1 10.8 1 9.2 1 8 2.2 8 3.8v1.1c0 1 .2 1.9.5 2.8L8.9 9H4.1C3 9 2 10 2 11.1c0 .7.4 1.4.9 1.8-.6.4-.9 1-.9 1.7 0 .9.5 1.6 1.3 2-.2.3-.3.7-.3 1 0 1.1.9 2.1 2 2.1v.1C5 21 6 22 7.1 22h7.5c1.2 0 2.5-.3 3.6-.8l.3-.2H21V11h-1.5zm-.5 8h-1l-.7.4c-.8.4-1.8.6-2.7.6H7.7c-.4 0-.8-.3-1-.7l-.3-.9-.8-.4c-.4-.1-.7-.6-.6-1l.2-1-.8-.7c-.3-.4-.4-.9-.1-1.3l.7-1.1-.7-1.1c-.3-.4-.1-.8.3-.8h7l-1.3-3.9c-.2-.7-.3-1.5-.3-2.2V3.8c0-.5.3-.8.8-.8.3 0 .6.2.7.5L12 5c.4 1.3 1.2 2.5 2.2 3.5l4.5 4.5h.3v6z' },
            { label: 'Comentar', d: 'M7 9h10v1H7V9zm0 4h7v-1H7v1zm16-2c0 2.2-1 4.3-2.8 5.6L12 22v-4H8c-3.9 0-7-3.1-7-7s3.1-7 7-7h8c3.9 0 7 3.1 7 7zm-2 0c0-2.8-2.2-5-5-5H8c-2.8 0-5 2.2-5 5s2.2 5 5 5h6v2.3l5-3.3c1.3-.9 2-2.4 2-4z' },
            { label: 'Compartir', d: 'M18.4 5H16l3.9 6H8c-3.4 0-6 2.8-6 5.9 0 .6.1 1.2.3 1.8L3 21h2.1l-.9-2.8c-.1-.4-.2-.8-.2-1.2 0-2.1 1.6-4 3.9-4h12L16 19h2.4l4.6-7-4.6-7z' },
            { label: 'Enviar', d: 'M21.354 3.644 2.43 8.98a.812.812 0 0 0-.128 1.517l8.695 4.118c.17.08.306.217.387.387l4.118 8.695a.812.812 0 0 0 1.517-.128l5.337-18.924a.813.813 0 0 0-1.002-1.002ZM11.26 14.74l4.596-4.596', isStroke: true },
          ].map(({ label, d, isStroke }) => (
            <button
              key={label}
              type="button"
              className="flex flex-1 items-center justify-center gap-1.5 rounded px-2 py-2 text-sm font-semibold text-[var(--text-muted)] transition-colors hover:bg-[var(--hover)]"
            >
              {isStroke ? (
                <svg aria-hidden="true" className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" viewBox="0 0 26 26">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={d} />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                  <path d={d} fill="currentColor" />
                </svg>
              )}
              <span className="text-xs">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

