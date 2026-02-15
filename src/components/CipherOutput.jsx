export default function CipherOutput({ output, onCopy, showCopyButton }) {

  return (
    <div id="result-container">
      <div id="result">{output}</div>
      <div className="fade-overlay"></div>

      {showCopyButton && (
        <button
          type="button"
          id="copy"
          className="copy options"
          onClick={onCopy}
        >
          <i className="fa-regular fa-copy"></i> <span style={{ paddingLeft: '3px' }}>Copy</span>
        </button>
      )}
    </div>
  )
}
