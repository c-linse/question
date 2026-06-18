export default function SuccessScreen() {
  return (
    <div className="card">
      <span className="card-emoji">🎉</span>
      <h1 className="card-title">Yay! Can't wait!</h1>
      <p className="card-subtitle">Here's what I have planned for us ✨</p>

      <div className="date-details">
        <div className="date-detail-row">
          <span className="date-detail-icon">📅</span>
          <span>Saturday evening</span>
        </div>
        <div className="date-detail-row">
          <span className="date-detail-icon">📍</span>
          <span>Biel/Bienne, L'Osteria</span>
        </div>
        <div className="date-detail-row">
          <span className="date-detail-icon">🕖</span>
          <span>17:30</span>
        </div>
        <div className="date-detail-row">
          <span className="date-detail-icon">🌹</span>
          <span>Pizza + walk through Biel</span>
        </div>
      </div>

      <p className="date-signature">— Christoph 💜</p>
    </div>
  )
}
