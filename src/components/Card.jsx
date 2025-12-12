const Card = ({ card, onClick }) => {
  return (
    <div
      className={`card ${card.isFlipped ? "flipped" : ""}`}
      onClick={() => {
        console.log("clicked:", card)
        onClick()
      }}
    >
      <div className="card-front">?</div>
      <div className="card-back">{card.value}</div>
    </div>
  )
}

export default Card
