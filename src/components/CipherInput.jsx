export default function CipherInput({
  inputText,
  mode,
  onInputChange,
  onClear,
  onPaste,
  onTranslate,
  showTranslateButton,
}) {
  const getPlaceholder = () => {
    return mode === 'encrypt' ? 'Type here to encrypt text' : 'Type here to decrypt text'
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
          onClick={onClear}
          data-title="Clear source text"
        >
          <i className="fa-solid fa-trash"></i>
        </button>
      )}

      {inputText.trim() === '' && (
        <button
          type="button"
          id="paste"
          className="options pasteText"
          onClick={onPaste}
        >
          <i className="fa-regular fa-paste"></i> Paste Text
        </button>
      )}

      {showTranslateButton && (
        <button
          type="submit"
          className="translate options"
          id="translatebtn"
          onClick={onTranslate}
        >
          ➡
        </button>
      )}
    </div>
  )
}
