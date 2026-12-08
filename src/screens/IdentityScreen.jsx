export default function IdentityScreen({ onYes }) {
  return (
    <div className="card">
      <span className="card-emoji">🌸</span>
      <h1 className="card-title">Are you still my Meli?</h1>
      <p className="card-subtitle">Quick identity check, for old times' sake 😉</p>
      <div className="btn-row">
        <button className="btn btn-yes" onClick={onYes}>
          Always! 😊
        </button>
        <button className="btn btn-no" disabled tabIndex={-1} aria-disabled="true">
          No
        </button>
      </div>
    </div>
  )
}
