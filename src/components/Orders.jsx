function Orders({ orders }) {
  return (
    <section className="page-section account-page">
      <p className="eyebrow">YOUR GROZO HISTORY</p>
      <h1 className="account-title">Your orders</h1>
      <p className="section-description">A handy list of the good things you’ve ordered.</p>
      {orders.length === 0 ? (
        <div className="account-empty">
          <div className="empty-cart-icon" aria-hidden="true">▤</div>
          <h2>No orders just yet</h2>
          <p>Your orders will show up here after checkout.</p>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <article className="order-card" key={order.id}>
              <div className="order-card-header">
                <div>
                  <p className="eyebrow">ORDER #{String(order.id).slice(-8)}</p>
                  <p className="order-date">{new Date(order.date).toLocaleString()}</p>
                </div>
                <span className="order-status">Confirmed</span>
              </div>
              <div className="order-items">
                {order.items.map((item) => (
                  <div className="order-item" key={item.id}>
                    <span>{item.name} <small>× {item.quantity}</small></span>
                    <strong>₹{(item.price * item.quantity).toFixed(2)}</strong>
                  </div>
                ))}
              </div>
              <div className="order-total"><span>Order total</span><strong>₹{Number(order.total).toFixed(2)}</strong></div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default Orders
