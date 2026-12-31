import { useState } from 'react'
import { PenLine, RefreshCw } from 'lucide-react'
import { writingPrompts } from '../content/posts'

export default function WritingPrompt() {
  const [promptIndex, setPromptIndex] = useState(0)

  return (
    <section className="prompt-panel" aria-labelledby="prompt-title">
      <div className="prompt-panel__icon" aria-hidden="true">
        <PenLine size={22} strokeWidth={1.5} />
      </div>
      <div className="prompt-panel__content">
        <p className="section-label">不知道写什么？</p>
        <h2 id="prompt-title">{writingPrompts[promptIndex]}</h2>
        <button
          type="button"
          className="text-button"
          onClick={() => setPromptIndex((promptIndex + 1) % writingPrompts.length)}
        >
          <RefreshCw size={16} strokeWidth={1.7} aria-hidden="true" />
          换一个题目
        </button>
      </div>
    </section>
  )
}
