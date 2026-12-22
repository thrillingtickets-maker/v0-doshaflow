"use client"

import { useEffect, useRef, useState } from "react"
import { DEFAULT_HEIGHT, HEIGHT_MESSAGE, WIDGET_PATH, embedCode } from "@/lib/quiz-widget"

/** Live preview of the widget, sized by the same height message hosts use. */
export function QuizWidgetPreview() {
  const frameRef = useRef<HTMLIFrameElement | null>(null)

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.origin !== window.location.origin) return
      const data = event.data as { type?: string; height?: number } | null
      if (!data || data.type !== HEIGHT_MESSAGE || typeof data.height !== "number") return
      if (frameRef.current) {
        frameRef.current.style.height = `${Math.min(Math.max(data.height, 400), 3000)}px`
      }
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [])

  return (
    <iframe
      ref={frameRef}
      src={`${WIDGET_PATH}?ref=doshaflow.com`}
      title="Preview of the free dosha quiz widget"
      loading="lazy"
      className="w-full rounded-2xl border border-border/60 bg-card"
      style={{ height: DEFAULT_HEIGHT }}
    />
  )
}

/** The copy-paste embed code with a copy button. */
export function QuizWidgetCode() {
  const code = embedCode()
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="rounded-2xl border border-border/60 bg-card overflow-hidden">
      <div className="flex items-center justify-between gap-4 px-4 py-3 border-b border-border/60 bg-secondary/30">
        <span className="text-sm font-medium text-foreground">Embed code</span>
        <button
          type="button"
          onClick={copy}
          className="text-sm font-medium px-4 py-1.5 rounded-full bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
        >
          {copied ? "Copied" : "Copy code"}
        </button>
      </div>
      <pre className="p-4 text-xs leading-relaxed overflow-x-auto whitespace-pre text-foreground/90">
        <code>{code}</code>
      </pre>
    </div>
  )
}
