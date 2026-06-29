'use client'

import { type FormatType } from '@/lib/unicodeFormatter'

interface FormatToolbarProps {
  onFormat: (format: FormatType) => void
  onUndo?: () => void
  onRedo?: () => void
  canUndo?: boolean
  canRedo?: boolean
}

function UndoIcon() {
  return (
   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
  <path d="M3 7v6h6"/>
  <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/>
</svg>
  )
}
function RedoIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
  <path d="M21 7v6h-6"/>
  <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7"/>
</svg>
  )
}
function BoldIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 12H14C16.2091 12 18 10.2091 18 8C18 5.79086 16.2091 4 14 4H6V12ZM6 12H15C17.2091 12 19 13.7909 19 16C19 18.2091 17.2091 20 15 20H6V12Z"/>
    </svg>
  )
}
function ItalicIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 4H10M14 20H5M15 4L9 20"/>
    </svg>
  )
}
function UnderlineIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 4V11C18 14.3137 15.3137 17 12 17C8.68629 17 6 14.3137 6 11V4M4 21H20"/>
    </svg>
  )
}
function StrikeIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 7H13C14.6569 7 16 8.34315 16 10C16 11.6569 14.6569 13 13 13H4M20 13H15M5 13C5 13 5 17 9 17H15"/>
    </svg>
  )
}
function BulletIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="4" cy="6" r="1.5" fill="currentColor" stroke="none"/>
      <circle cx="4" cy="12" r="1.5" fill="currentColor" stroke="none"/>
      <circle cx="4" cy="18" r="1.5" fill="currentColor" stroke="none"/>
      <line x1="9" y1="6" x2="21" y2="6"/>
      <line x1="9" y1="12" x2="21" y2="12"/>
      <line x1="9" y1="18" x2="21" y2="18"/>
    </svg>
  )
}
function NumberedIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="10" y1="6" x2="21" y2="6"/>
      <line x1="10" y1="12" x2="21" y2="12"/>
      <line x1="10" y1="18" x2="21" y2="18"/>
      <path d="M4 6h1V4M4 10h2M4 14h1.5a.5.5 0 010 1H4a.5.5 0 000 1h2" strokeWidth="1.8"/>
    </svg>
  )
}
function ClearIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>
    </svg>
  )
}

const buttons: {
  key: FormatType
  icon: React.ReactNode
  label: string
}[] = [
  { key: 'bold', icon: <BoldIcon />, label: 'Negrita' },
  { key: 'italic', icon: <ItalicIcon />, label: 'Cursiva' },
  { key: 'underline', icon: <UnderlineIcon />, label: 'Subrayado' },
  { key: 'strikethrough', icon: <StrikeIcon />, label: 'Tachado' },
  { key: 'boldItalic', icon: <span className="text-[10px] font-bold tracking-tight">B/</span>, label: 'Negrita + Cursiva' },
]

const listButtons: {
  key: FormatType
  icon: React.ReactNode
  label: string
}[] = [
  { key: 'bulletList', icon: <BulletIcon />, label: 'Viñetas' },
  { key: 'numberedList', icon: <NumberedIcon />, label: 'Numerada' },
]

export default function FormatToolbar({ onFormat, onUndo, onRedo, canUndo, canRedo }: FormatToolbarProps) {
  return (
    <div className="flex flex-wrap items-center gap-1 border-b border-[var(--toolbar-border)] bg-[var(--card)] px-3 py-2">
      <button
        type="button"
        onClick={() => onUndo?.()}
        disabled={!canUndo}
        title="Deshacer"
        className="inline-flex items-center justify-center rounded-lg p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--text)] disabled:opacity-30 disabled:pointer-events-none"
      >
        <UndoIcon />
      </button>
      <button
        type="button"
        onClick={() => onRedo?.()}
        disabled={!canRedo}
        title="Rehacer"
        className="inline-flex items-center justify-center rounded-lg p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--text)] disabled:opacity-30 disabled:pointer-events-none"
      >
        <RedoIcon />
      </button>

      <span className="w-px h-5 bg-[var(--toolbar-border)] mx-0.5" />

      <button
        type="button"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => onFormat('clearFormat')}
        title="Limpiar formato"
        className="inline-flex items-center justify-center rounded-lg p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--text)]"
      >
        <ClearIcon />
      </button>

      <span className="w-px h-5 bg-[var(--toolbar-border)] mx-0.5" />

      {buttons.map(({ key, icon, label }) => (
        <button
          key={key}
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => onFormat(key)}
          title={label}
          className="inline-flex items-center justify-center rounded-lg p-1.5 text-[var(--text)] transition-colors hover:bg-[var(--hover)]"
        >
          {icon}
        </button>
      ))}

      <span className="w-px h-5 bg-[var(--toolbar-border)] mx-0.5" />

      {listButtons.map(({ key, icon, label }) => (
        <button
          key={key}
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => onFormat(key)}
          title={label}
          className="inline-flex items-center justify-center rounded-lg p-1.5 text-[var(--text)] transition-colors hover:bg-[var(--hover)]"
        >
          {icon}
        </button>
      ))}
    </div>
  )
}
