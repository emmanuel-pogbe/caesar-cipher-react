import { useState, useRef } from 'react'
import './App.css'
import CipherInput from './components/CipherInput'
import CipherOutput from './components/CipherOutput'

function App() {
  // State management
  const [inputText, setInputText] = useState('')
  const [shiftKey, setShiftKey] = useState(1)
  const [mode, setMode] = useState('encrypt')
  const [output, setOutput] = useState('')
  const [showPopup, setShowPopup] = useState('')
  const popupTimeoutRef = useRef(null)

  // Helper functions
  const mod = (n, m) => ((n % m) + m) % m

  const isAlphabet = (char) => {
    const code = char.charCodeAt(0)
    return (code >= 65 && code <= 90) || (code >= 97 && code <= 122)
  }

  const isUpper = (char) => {
    const code = char.charCodeAt(0)
    return code >= 65 && code <= 90
  }

  const isLower = (char) => {
    const code = char.charCodeAt(0)
    return code >= 97 && code <= 122
  }

  // Cipher logic
  const performCipher = (text, shift, cipherMode) => {
    let result = []

    if (cipherMode === 'encrypt') {
      for (let char of text) {
        if (isAlphabet(char)) {
          if (isUpper(char)) {
            result.push(
              String.fromCharCode(
                mod(char.charCodeAt(0) - 'A'.charCodeAt(0) + parseInt(shift), 26) + 'A'.charCodeAt(0)
              )
            )
          }
          if (isLower(char)) {
            result.push(
              String.fromCharCode(
                mod(char.charCodeAt(0) - 'a'.charCodeAt(0) + parseInt(shift), 26) + 'a'.charCodeAt(0)
              )
            )
          }
        } else {
          result.push(char)
        }
      }
    } else if (cipherMode === 'decrypt') {
      for (let char of text) {
        if (isAlphabet(char)) {
          if (isUpper(char)) {
            result.push(
              String.fromCharCode(
                mod(char.charCodeAt(0) - 'A'.charCodeAt(0) - parseInt(shift), 26) + 'A'.charCodeAt(0)
              )
            )
          }
          if (isLower(char)) {
            result.push(
              String.fromCharCode(
                mod(char.charCodeAt(0) - 'a'.charCodeAt(0) - parseInt(shift), 26) + 'a'.charCodeAt(0)
              )
            )
          }
        } else {
          result.push(char)
        }
      }
    }

    return result.join('')
  }

  // Handle input change
  const handleInputChange = (e) => {
    setInputText(e.target.value)
  }

  // Handle shift key change
  const handleShiftChange = (e) => {
    const value = parseInt(e.target.value) || 0
    if (value >= 0 && value <= 25) {
      setShiftKey(value)
    }
  }

  // Increment/Decrement shift key
  const handleIncrement = () => {
    if (shiftKey < 25) {
      setShiftKey(shiftKey + 1)
    }
  }

  const handleDecrement = () => {
    if (shiftKey > 0) {
      setShiftKey(shiftKey - 1)
    }
  }

  // Handle mode change
  const handleModeChange = (e) => {
    setMode(e.target.value)
  }

  // Handle translation/cipher
  const handleTranslate = (e) => {
    e.preventDefault()
    if (inputText.trim()) {
      const cipheredText = performCipher(inputText, shiftKey, mode)
      setOutput(cipheredText)
    }
  }

  // Clear input
  const handleClear = () => {
    setInputText('')
  }

  // Copy to clipboard
  const handleCopy = async () => {
    if (output.trim()) {
      try {
        await navigator.clipboard.writeText(output)
        showPopupMessage('Text Copied')
      } catch (err) {
        console.error('Failed to copy: ', err)
      }
    }
  }

  // Paste from clipboard
  const handlePaste = async () => {
    try {
      const clipboardText = await navigator.clipboard.readText()
      if (clipboardText) {
        setInputText(clipboardText)
      } else {
        showPopupMessage('No content found in clipboard')
      }
    } catch (err) {
      console.error('Failed to paste text: ', err)
      showPopupMessage('No content found in clipboard')
    }
  }

  // Show popup message
  const showPopupMessage = (message) => {
    setShowPopup(message)
    if (popupTimeoutRef.current) {
      clearTimeout(popupTimeoutRef.current)
    }
    popupTimeoutRef.current = setTimeout(() => {
      setShowPopup('')
    }, 2000)
  }

  return (
    <div className="app">
      <header>
        <h1>Caesar Cipher</h1>
      </header>

      <div className="container">
        <form onSubmit={handleTranslate} id="translate">
          {/* Mode Toggle */}
          <div id="radioW">
            <input
              type="radio"
              name="choice"
              value="encrypt"
              checked={mode === 'encrypt'}
              onChange={handleModeChange}
              className="selectors"
              id="encrypt"
            />
            <input
              type="radio"
              name="choice"
              value="decrypt"
              checked={mode === 'decrypt'}
              onChange={handleModeChange}
              className="selectors"
              id="decrypt"
            />
            <div className="toggle-container">
              <label htmlFor="encrypt">Encrypt</label>
              <label htmlFor="decrypt">Decrypt</label>
            </div>
          </div>

          {/* Shift Key Controls */}
          <div id="shift">
            <label htmlFor="shiftKey" className="shift-label">
              Shift Key
            </label>
            <button type="button" onClick={handleDecrement} className="change">
              −
            </button>
            <input
              type="number"
              id="shiftKey"
              value={shiftKey}
              onChange={handleShiftChange}
              min="0"
              max="25"
              name="shiftKey"
            />
            <button type="button" onClick={handleIncrement} className="change">
              +
            </button>
          </div>

          {/* Input and Output Areas */}
          <div id="texts">
            <CipherInput
              inputText={inputText}
              mode={mode}
              onInputChange={handleInputChange}
              onClear={handleClear}
              onPaste={handlePaste}
              onTranslate={handleTranslate}
              showTranslateButton={inputText.trim() !== ''}
            />

            <CipherOutput
              output={output}
              onCopy={handleCopy}
              showCopyButton={output.trim() !== ''}
            />
          </div>
        </form>
      </div>

      {/* Popup Messages */}
      {showPopup && (
        <div className={`popup show`}>
          {showPopup}
        </div>
      )}
    </div>
  )
}

export default App
