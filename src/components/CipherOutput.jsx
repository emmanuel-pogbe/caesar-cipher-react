import { useState } from 'react'

export default function CipherOutput({ output, onCopy, showCopyButton }) {
  const [ripple, setRipple] = useState(null)

  const handleRipple = (e, callback) => {
    const button = e.currentTarget
    const rect = button.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height)
    const x = e.clientX - rect.left - size / 2
    const y = e.clientY - rect.top - size / 2

    setRipple({ x, y, size })

    setTimeout(() => {
      setRipple(null)
    }, 600)

    callback && callback()
  }

  return (
    <div id="result-container">
      <div id="result">{output}</div>
      <div className="fade-overlay"></div>

      {showCopyButton && (
        <button
          type="button"
          id="copy"
          className="copy options"
          style={{ position: 'relative', overflow: 'visible' }}
          onClick={(e) => handleRipple(e, onCopy)}
        >
          <i className="fa-regular fa-copy"></i> <span style={{ paddingLeft: '3px' }}>Copy</span>
          {ripple && (
            <span
              className="ripple"
              style={{
                width: `${ripple.size}px`,
                height: `${ripple.size}px`,
                left: `${ripple.x}px`,
                top: `${ripple.y}px`,
              }}
            />
          )}
        </button>
      )}
    </div>
  )
}
