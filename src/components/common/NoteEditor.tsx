import React, { useState, useEffect, useRef } from 'react'
import { StickyNote, X, Check, Edit3 } from 'lucide-react'
import ChalkButton from './ChalkButton'
import { cn } from '@/lib/utils'

interface NoteEditorProps {
  note: string
  onSave: (note: string) => void
  onRemove?: () => void
  vegetableName: string
  triggerSize?: 'sm' | 'md'
  className?: string
}

export default function NoteEditor({
  note,
  onSave,
  onRemove,
  vegetableName,
  triggerSize = 'md',
  className,
}: NoteEditorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [draftNote, setDraftNote] = useState(note)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const hasNote = note.length > 0

  useEffect(() => {
    setDraftNote(note)
  }, [note])

  useEffect(() => {
    if (isOpen && textareaRef.current) {
      textareaRef.current.focus()
      textareaRef.current.setSelectionRange(draftNote.length, draftNote.length)
    }
  }, [isOpen, draftNote.length])

  const handleSave = () => {
    onSave(draftNote)
    setIsOpen(false)
  }

  const handleRemove = () => {
    if (onRemove) {
      onRemove()
    }
    setDraftNote('')
    setIsOpen(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setIsOpen(false)
      setDraftNote(note)
    }
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleSave()
    }
  }

  const triggerIconSize = triggerSize === 'sm' ? 'w-4 h-4' : 'w-5 h-5'
  const triggerPadding = triggerSize === 'sm' ? 'p-1.5' : 'p-2'

  if (isOpen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <div
          className="w-full max-w-lg animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative rounded-lg p-6 bg-emerald-950/95 backdrop-blur-md border-2 border-yellow-400/50 shadow-2xl shadow-yellow-900/50">
            <div className="absolute inset-0 rounded-lg opacity-10 pointer-events-none" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            }} />

            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center">
                    <StickyNote className="w-5 h-5 text-yellow-300" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-yellow-200" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}>
                      {hasNote ? '编辑备注' : '添加备注'}
                    </h3>
                    <p className="text-sm text-emerald-300/70">
                      {vegetableName}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setIsOpen(false)
                    setDraftNote(note)
                  }}
                  className="p-2 rounded-lg text-emerald-300/60 hover:text-emerald-200 hover:bg-emerald-400/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-4">
                <textarea
                  ref={textareaRef}
                  value={draftNote}
                  onChange={(e) => setDraftNote(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="记点什么吧，比如为什么留意这个蔬菜，或者打算怎么做来吃..."
                  className={cn(
                    'w-full h-40 p-4 rounded-lg resize-none',
                    'bg-emerald-900/50 border-2 border-emerald-400/30',
                    'text-emerald-50 placeholder:text-emerald-300/40',
                    'focus:outline-none focus:border-yellow-400/60 focus:bg-emerald-900/70',
                    'transition-all duration-200',
                    'text-base leading-relaxed'
                  )}
                  style={{
                    textShadow: '1px 1px 2px rgba(0,0,0,0.2)',
                  }}
                />
                <div className="flex justify-between mt-2 text-xs text-emerald-300/50">
                  <span>
                    {draftNote.length} 字符
                  </span>
                  <span>
                    ⌘/Ctrl + Enter 保存
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                {hasNote && onRemove && (
                  <ChalkButton
                    variant="danger"
                    onClick={handleRemove}
                    className="flex-1"
                  >
                    <X className="w-4 h-4 mr-2" />
                    删除备注
                  </ChalkButton>
                )}
                <ChalkButton
                  variant="secondary"
                  onClick={() => {
                    setIsOpen(false)
                    setDraftNote(note)
                  }}
                  className={hasNote && onRemove ? 'flex-1' : ''}
                >
                  取消
                </ChalkButton>
                <ChalkButton
                  variant="success"
                  onClick={handleSave}
                  className="flex-1"
                >
                  <Check className="w-4 h-4 mr-2" />
                  保存
                </ChalkButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <button
      onClick={(e) => {
        e.stopPropagation()
        setIsOpen(true)
      }}
      className={cn(
        triggerPadding,
        'rounded-full transition-all duration-200',
        'hover:scale-110 active:scale-95',
        hasNote
          ? 'text-yellow-400 bg-yellow-400/20 hover:bg-yellow-400/30'
          : 'text-white/60 hover:text-yellow-300 hover:bg-white/10',
        className
      )}
      title={hasNote ? `编辑备注：${note}` : '添加备注'}
    >
      <Edit3 className={triggerIconSize} />
    </button>
  )
}
