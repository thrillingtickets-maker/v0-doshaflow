"use client"

import { useState } from "react"
import { trackConversion } from "@/lib/analytics"

export function TeaWaitlist() {
  const [email, setEmail] = useState("")
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle")

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    const value = email.trim()
    if (!value || !value.includes("@")) return
    setState("loading")
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value }),
      })
      if (res.ok) trackConversion("waitlist_tea")
      setState(res.ok ? "done" : "error")
    } catch {
      setState("error")
    }
  }

  if (state === "done") {
    return <p className="font-medium text-foreground">You're on the list. We'll email you when the tea is ready.</p>
  }

  return (
    <form onSubmit={submit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        aria-label="Email address"
        className="flex-1 rounded-full border border-border bg-card px-5 py-3 text-sm text-foreground outline-none focus:border-primary"
      />
      <button
        type="submit"
        disabled={state === "loading"}
        className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-60"
      >
        {state === "loading" ? "..." : "Join the tea waitlist"}
      </button>
      {state === "error" && <p className="text-sm text-muted-foreground sm:basis-full">That didn't go through. Please try again.</p>}
    </form>
  )
}
