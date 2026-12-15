'use client'

import { useState } from 'react'

export default function CodeBlock({ children }: { children: string }) {
  const [label, setLabel] = useState('复制')

  async function copy() {
    try {
      await navigator.clipboard.writeText(children)
      setLabel('已复制')
    } catch {
      setLabel('请手动复制')
    }
    setTimeout(() => setLabel('复制'), 2000)
  }

  return (
    <div className="manual-code">
      <pre>
        <code>{children}</code>
      </pre>
      <button type="button" onClick={copy} aria-live="polite">
        {label}
      </button>
    </div>
  )
}
