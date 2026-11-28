import { useState } from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const PLACEHOLDER = /(\[[^\]]+\])/

// An example prompt to paste into your agent. Parts in [brackets] are placeholders: they're
// highlighted here and copied as-is, so you swap in your own words after pasting.
export function CopyPrompt({ text, className }: { text: string; className?: string }) {
  const [copied, setCopied] = useState(false)
  const parts = text.split(PLACEHOLDER).filter(Boolean)
  const hasPlaceholders = parts.some((p) => PLACEHOLDER.test(p))

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // Clipboard can be blocked; the text is still selectable.
    }
  }

  return (
    <div className={className}>
      <p className="mb-1.5 text-xs text-muted-foreground">
        <span className="font-medium">Try this</span>
        {hasPlaceholders && <> · fill in the highlighted parts after pasting</>}
      </p>
      <div className="flex items-center gap-2 rounded-lg border bg-background py-1 pr-1 pl-3">
        <span className="text-muted-foreground select-none">›</span>
        <code className="min-w-0 flex-1 font-mono text-[12.5px] leading-relaxed break-words">
          {parts.map((part, i) =>
            PLACEHOLDER.test(part) ? (
              <mark key={i} className="rounded-sm bg-placeholder px-0.5 text-placeholder-foreground">
                {part}
              </mark>
            ) : (
              part
            ),
          )}
        </code>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={copy}
          aria-label={copied ? "Copied" : "Copy prompt"}
          className={cn(copied && "text-foreground")}
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
        </Button>
      </div>
    </div>
  )
}
