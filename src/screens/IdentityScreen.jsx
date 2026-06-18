export default function IdentityScreen({ onYes }) {
  return (
    <div className="card">
      <span className="card-emoji">🌸</span>
      <h1 className="card-title">Are you Meli?</h1>
      <p className="card-subtitle">Please confirm your identity to continue</p>
      <div className="btn-row">
        <button className="btn btn-yes" onClick={onYes}>
          Yes, that's me! 😊
        </button>
        <button className="btn btn-no" disabled tabIndex={-1} aria-disabled="true">
          No
        </button>
      </div>
    </div>
  )
}
