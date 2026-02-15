import { useState } from 'react'

export default function CipherInput({
  inputText,
  mode,
  onInputChange,
  onClear,
  onPaste,
  onTranslate,
  showTranslateButton,
}) {
  const [ripple, setRipple] = useState(null)

  const getPlaceholder = () => {
    return mode === 'encrypt' ? 'Type here to encrypt text' : 'Type here to decrypt text'
  }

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
    <div id="textarea-container">
      <textarea
        name="input"
        id="text"
        placeholder={getPlaceholder()}
        value={inputText}
        onChange={onInputChange}
      />
      <div className="fade-overlay"></div>

      {inputText.trim() !== '' && (
        <button
          type="button"
          id="clear"
          className="remove tooltip fade"
          style={{ position: 'relative', overflow: 'visible' }}
          onClick={(e) => handleRipple(e, onClear)}
          data-title="Clear source text"
        >
          <i className="fa-solid fa-trash"></i>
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

      {inputText.trim() === '' && (
        <button
          type="button"
          id="paste"
          className="options pasteText"
          style={{ position: 'relative', overflow: 'visible' }}
          onClick={(e) => handleRipple(e, onPaste)}
        >
          <i className="fa-regular fa-paste"></i> Paste Text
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

      {showTranslateButton && (
        <button
          type="submit"
          className="translate options"
          id="translatebtn"
          style={{ position: 'relative', overflow: 'visible' }}
          onClick={(e) => handleRipple(e, onTranslate)}
        >
          ➡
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
