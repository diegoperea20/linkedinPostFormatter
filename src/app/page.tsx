'use client'

import { useState, useCallback, useEffect } from 'react'
import TextEditor from '@/components/TextEditor'
import LinkedInPreview from '@/components/LinkedInPreview'

function ThemeToggle() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDark(document.documentElement.classList.contains('dark'))
  }, [])

  const toggle = useCallback(() => {
    const next = !dark
    setDark(next)
    if (next) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [dark])

  return (
    <button
      type="button"
      onClick={toggle}
      title={dark ? 'Modo claro' : 'Modo oscuro'}
      className="p-2 rounded-lg text-[var(--text-muted)] hover:bg-[var(--hover)] transition-colors"
    >
      {dark ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="5"/>
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
        </svg>
      )}
    </button>
  )
}

export default function Home() {
  const [text, setText] = useState('')

  return (
    <div className="flex flex-col flex-1">
      <header className="border-b border-[var(--card-border)] bg-[var(--card)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#0A66C2] to-[#7FC15E] text-xs font-bold text-white">
              LP
            </div>
            <span className="text-sm font-bold text-[var(--text)]">LinkedInPostFormatter</span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-4 pt-10 pb-6">
          <h1 className="text-center text-3xl font-bold leading-tight tracking-tight text-[var(--text)] sm:text-4xl">
            Editor de Formato de Publicaciones de{' '}
            <span className="text-[#0A66C2]">LinkedIn</span>:
            <br />
            ¡Negrita, Cursiva, Subrayado y más!
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-center text-base leading-relaxed text-[var(--text-muted)]">
            Domina cómo formatear y estilizar tus publicaciones de LinkedIn.
            Aplica <strong>Negrita</strong>, <em>Cursiva</em>,{' '}
            <span className="underline">Subrayado</span>,{' '}
            <span className="line-through">Tachado</span> y más.
          </p>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-12">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <TextEditor onTextChange={setText} />
            <LinkedInPreview text={text} />
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--card-border)] bg-[var(--card)]">
        <div className="mx-auto max-w-6xl px-4 py-6 text-center text-sm text-[var(--text-muted)]">
          LinkedInPostFormatter {'\u00A9'} {new Date().getFullYear()}  Una
          herramienta gratuita para crear publicaciones profesionales en
          LinkedIn.
        </div>
      </footer>
    </div>
  )
}
