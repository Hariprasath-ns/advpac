function Cart({ items, onChangeQuantity, onRemove, onPlaceOrder, orderLoading }) {
  const total = items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0)

  return (
    <aside className="cart-panel" id="cart">
      <div className="cart-heading">
        <h2>Your cart</h2>
        <span className="cart-badge">{items.reduce((count, item) => count + item.quantity, 0)}</span>
      </div>
      {items.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-icon" aria-hidden="true">＋</div>
          <p>Your cart is waiting for something fresh.</p>
        </div>
      ) : (
        <>
          <div className="cart-lines">
            {items.map((item) => (
              <div className="cart-line" key={item.id}>
                <div className="cart-item">
                  <div>
                    <h3>{item.name}</h3>
                    <p>₹{Number(item.price).toFixed(2)} each</p>
                  </div>
                  <strong>₹{(Number(item.price) * item.quantity).toFixed(2)}</strong>
                </div>
                <div className="cart-item">
                  <div className="quantity-controls" aria-label={`${item.name} quantity`}>
                    <button
                      type="button"
                      aria-label={`Decrease ${item.name} quantity`}
                      onClick={() => onChangeQuantity(item.id, -1)}
                    >−</button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      aria-label={`Increase ${item.name} quantity`}
                      onClick={() => onChangeQuantity(item.id, 1)}
                      disabled={item.quantity >= item.stock}
                    >+</button>
                  </div>
                  <button className="remove-button" type="button" onClick={() => onRemove(item.id)}>Remove</button>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-total">
            <span>Total</span><strong>₹{total.toFixed(2)}</strong>
          </div>
          <button className="primary-button checkout-button" type="button" onClick={onPlaceOrder} disabled={orderLoading}>
            {orderLoading ? 'Placing order...' : 'Place order'}
          </button>
        </>
      )}
    </aside>
  )
}

export default Cart
