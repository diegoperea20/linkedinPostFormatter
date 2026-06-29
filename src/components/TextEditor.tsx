'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import FormatToolbar from './FormatToolbar'
import { applyFormat, type FormatType } from '@/lib/unicodeFormatter'

interface TextEditorProps {
  onTextChange: (text: string) => void
}

function useHistory(initial: string) {
  const [history, setHistory] = useState<string[]>([initial])
  const [index, setIndex] = useState(0)

  const current = history[index]

  const set = useCallback((val: string) => {
    setHistory((h) => [...h.slice(0, index + 1), val])
    setIndex((i) => i + 1)
  }, [index])

  const undo = useCallback(() => setIndex((i) => Math.max(0, i - 1)), [])
  const redo = useCallback(() => setIndex((i) => Math.min(history.length - 1, i + 1)), [history.length])
  const canUndo = index > 0
  const canRedo = index < history.length - 1

  return { text: current, set, undo, redo, canUndo, canRedo }
}

export default function TextEditor({ onTextChange }: TextEditorProps) {
  const { text, set, undo, redo, canUndo, canRedo } = useHistory('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    onTextChange(text)
  }, [text, onTextChange])

  const handleChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    set(e.target.value)
  }, [set])

  const applyTransform = useCallback((fn: (s: string) => string) => {
    const el = textareaRef.current
    if (!el) return
    const start = el.selectionStart
    const end = el.selectionEnd
    if (start === end) {
      set(fn(text))
    } else {
      const selected = text.substring(start, end)
      const transformed = fn(selected)
      const newText = text.substring(0, start) + transformed + text.substring(end)
      set(newText)
      requestAnimationFrame(() => {
        el.focus()
        el.setSelectionRange(start, start + transformed.length)
      })
    }
  }, [text, set])

  const handleFormat = useCallback((format: FormatType) => {
    applyTransform((s) => applyFormat(format, s))
  }, [applyTransform])

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const el = document.createElement('textarea')
      el.value = text
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [text])

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col overflow-hidden rounded-xl border border-[var(--card-border)] bg-[var(--card)] shadow-sm">
        <div className="flex items-center justify-between bg-[var(--card-header)] px-4 py-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
            Escribe tu Publicación
          </span>
        </div>
        <FormatToolbar
          onFormat={handleFormat}
          onUndo={undo}
          onRedo={redo}
          canUndo={canUndo}
          canRedo={canRedo}
        />
        <textarea
          ref={textareaRef}
          value={text}
          onChange={handleChange}
          placeholder="Escribe aquí tu publicación de LinkedIn..."
          className="min-h-[260px] w-full resize-y border-0 bg-[var(--card)] px-4 py-3 text-[15px] leading-relaxed text-[var(--text)] placeholder-zinc-400 focus:outline-none focus:ring-0"
          style={{
            fontFamily: "'Inter', 'Segoe UI', 'Noto Sans', Arial, sans-serif",
          }}
        />
        <div className="flex items-center justify-between border-t border-[var(--card-border)] px-4 py-3">
          <span className="text-xs text-[var(--text-muted)]">
            {text.length} caracteres
          </span>
          <button
            type="button"
            onClick={() => set('')}
            className="text-xs font-medium text-[var(--text-muted)] hover:text-red-500 transition-colors"
          >
            Borrar todo
          </button>
        </div>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        className={`w-full py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-sm ${
          copied
            ? 'bg-emerald-500 text-white shadow-emerald-200'
            : 'bg-[#0A66C2] hover:bg-[#0958a8] active:scale-[.98] text-white shadow-blue-200'
        }`}
      >
        {copied ? '\u2713 ¡Copiado al portapapeles!' : 'Copiar al Portapapeles'}
      </button>
    </div>
  )
}
