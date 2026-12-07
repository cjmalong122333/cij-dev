import { useEffect, useState } from 'react'

interface TypingWordsProps {
  words: ReadonlyArray<string>
  typingSpeedMs?: number
  deletingSpeedMs?: number
  pauseAfterWordMs?: number
  pauseBetweenWordsMs?: number
  className?: string
}

type Phase = 'typing' | 'pausing' | 'deleting' | 'waiting'

export function TypingWords({
  words,
  typingSpeedMs = 80,
  deletingSpeedMs = 45,
  pauseAfterWordMs = 1500,
  pauseBetweenWordsMs = 320,
  className,
}: TypingWordsProps) {
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const [wordIndex, setWordIndex] = useState(0)
  const [charCount, setCharCount] = useState(0)
  const [phase, setPhase] = useState<Phase>('typing')

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (reducedMotion || words.length === 0) return

    const currentWord = words[wordIndex % words.length]
    let delay = typingSpeedMs

    if (phase === 'typing') {
      if (charCount >= currentWord.length) {
        const timer = window.setTimeout(() => setPhase('pausing'), 0)
        return () => window.clearTimeout(timer)
      }
      delay = typingSpeedMs + (charCount % 3) * 14
      const timer = window.setTimeout(() => {
        setCharCount((count) => count + 1)
      }, delay)
      return () => window.clearTimeout(timer)
    }

    if (phase === 'pausing') {
      const timer = window.setTimeout(() => setPhase('deleting'), pauseAfterWordMs)
      return () => window.clearTimeout(timer)
    }

    if (phase === 'deleting') {
      if (charCount <= 0) {
        const timer = window.setTimeout(() => {
          setWordIndex((idx) => (idx + 1) % words.length)
          setPhase('waiting')
        }, 0)
        return () => window.clearTimeout(timer)
      }
      const timer = window.setTimeout(() => {
        setCharCount((count) => Math.max(0, count - 1))
      }, deletingSpeedMs)
      return () => window.clearTimeout(timer)
    }

    const timer = window.setTimeout(() => setPhase('typing'), pauseBetweenWordsMs)
    return () => window.clearTimeout(timer)
  }, [
    charCount,
    deletingSpeedMs,
    pauseAfterWordMs,
    pauseBetweenWordsMs,
    phase,
    reducedMotion,
    typingSpeedMs,
    wordIndex,
    words,
  ])

  if (words.length === 0) return null

  const activeWord = words[wordIndex % words.length]
  const visibleText = reducedMotion
    ? words.join(' · ')
    : activeWord.slice(0, charCount)
  const isActivelyTyping = phase === 'typing' || phase === 'deleting'

  return (
    <p className={className}>
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden="true" className="typing-words-track">
        <span className="typing-words-text">{visibleText}</span>
        {!reducedMotion && (
          <span
            className={`typing-cursor${isActivelyTyping ? ' is-solid' : ''}`}
          />
        )}
      </span>
    </p>
  )
}

export default TypingWords
