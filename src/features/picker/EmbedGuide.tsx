import { Check, Copy, X } from 'lucide-react'
import { useState } from 'react'

type EmbedGuideProps = {
  open: boolean
  fileName: string
  size: number
  kind: 'loader' | 'icon'
  onClose: () => void
}

export function EmbedGuide({ open, fileName, size, kind, onClose }: EmbedGuideProps) {
  const inlineSnippet = `<div class="avatar-${kind}" aria-busy="true" aria-label="Loading">
  <!-- Paste the copied SVG here -->
</div>`

  const objectSnippet = `<object
  data="/path/to/${fileName}"
  type="image/svg+xml"
  width="${size}"
  height="${size}"
  aria-label="Loading"
></object>`

  const reactSnippet = `export function Avatar${kind === 'loader' ? 'Loader' : 'Icon'}() {
  return (
    <object
      data="/${fileName}"
      type="image/svg+xml"
      width={${size}}
      height={${size}}
      aria-label="Loading"
    />
  )
}`

  return (
    <>
      <button
        type="button"
        className={open ? 'lab-drawer-backdrop is-open' : 'lab-drawer-backdrop'}
        aria-label="Close embed guide"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />
      <aside
        className={open ? 'lab-drawer is-start is-open' : 'lab-drawer is-start'}
        aria-hidden={!open}
        aria-label="How to use on any website"
      >
        <header className="lab-drawer-head">
          <div>
            <p>Embed</p>
            <strong>Use on any website</strong>
          </div>
          <button type="button" className="lab-drawer-close" aria-label="Close" onClick={onClose}>
            <X size={18} strokeWidth={2.25} />
          </button>
        </header>

        <div className="lab-drawer-body">
          <section className="lab-drawer-section">
            <p className="lab-drawer-copy">
              Loader and Icon exports are self-contained SVG files. Motion is baked in with SMIL, so
              they loop in the browser without CSS or JavaScript. Pick one of the options below.
            </p>
          </section>

          <section className="lab-drawer-section">
            <p className="lab-drawer-label">Option A — paste inline</p>
            <p className="lab-drawer-copy">
              Copy the SVG from the lab and paste the markup into your HTML. Inline SVG is the most
              reliable way to keep the animation playing.
            </p>
            <SnippetBlock code={inlineSnippet} />
          </section>

          <section className="lab-drawer-section">
            <p className="lab-drawer-label">Option B — download as a file</p>
            <p className="lab-drawer-copy">
              Save the SVG, host it with your site assets, then load it with{' '}
              <code className="lab-code-inline">&lt;object&gt;</code>. Prefer this over{' '}
              <code className="lab-code-inline">&lt;img&gt;</code> when you need the motion to run in
              every browser.
            </p>
            <SnippetBlock code={objectSnippet} />
          </section>

          <section className="lab-drawer-section">
            <p className="lab-drawer-label">Option C — React / JSX</p>
            <p className="lab-drawer-copy">
              Keep the downloaded file in <code className="lab-code-inline">public/</code> and point
              an object tag at it. Avoid putting animated SMIL SVG only inside an{' '}
              <code className="lab-code-inline">&lt;img&gt;</code>.
            </p>
            <SnippetBlock code={reactSnippet} />
          </section>

          <section className="lab-drawer-section">
            <p className="lab-drawer-label">Tips</p>
            <ul className="lab-drawer-list">
              <li>Width and height are already set on the export ({size}px for this recipe).</li>
              <li>You can still scale it with CSS on the wrapper or object.</li>
              <li>Pose exports are still drawings — no motion — and work fine as img or inline SVG.</li>
            </ul>
          </section>
        </div>
      </aside>
    </>
  )
}

function SnippetBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1400)
  }

  return (
    <div className="lab-snippet">
      <pre className="lab-code">{code}</pre>
      <button type="button" className="lab-snippet-copy" onClick={copy}>
        {copied ? <Check size={14} strokeWidth={2.4} /> : <Copy size={14} strokeWidth={2.4} />}
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  )
}
