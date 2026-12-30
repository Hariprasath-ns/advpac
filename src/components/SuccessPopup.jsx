function SuccessPopup({ message, onClose }) {
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section className="success-modal" role="alertdialog" aria-modal="true" aria-labelledby="success-title">
        <div className="success-icon" aria-hidden="true">✓</div>
        <h2 id="success-title">All done!</h2>
        <p>{message}</p>
        <button className="primary-button" type="button" onClick={onClose}>Continue</button>
      </section>
    </div>
  )
}

export default SuccessPopup
