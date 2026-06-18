export default function SuccessScreen() {
  return (
    <div className="card">
      <span className="card-emoji">🎉</span>
      <h1 className="card-title">Yay! Can't wait!</h1>
      <p className="card-subtitle">Here's what I have planned for us ✨</p>

      <div className="date-details">
        <div className="date-detail-row">
          <span className="date-detail-icon">📅</span>
          <span>[Day, Date]</span>
        </div>
        <div className="date-detail-row">
          <span className="date-detail-icon">📍</span>
          <span>[Location]</span>
        </div>
        <div className="date-detail-row">
          <span className="date-detail-icon">🕖</span>
          <span>[Time]</span>
        </div>
        <div className="date-detail-row">
          <span className="date-detail-icon">🌹</span>
          <span>[Activity]</span>
        </div>
      </div>

      <p className="date-signature">— Christoph 💜</p>
    </div>
  )
}
