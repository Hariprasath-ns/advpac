function ProductCard({ product, onAddToCart }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img className="product-image" src={product.image} alt={product.name} />
        <span className="product-category">{product.category}</span>
      </div>
      <div className="product-card-body">
        <h3>{product.name}</h3>
        <p className="product-stock">
          {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
        </p>
        <div className="product-card-bottom">
          <span className="price">₹{Number(product.price).toFixed(2)}</span>
          <button
            className="primary-button"
            type="button"
            onClick={() => onAddToCart(product)}
            disabled={product.stock < 1}
          >
            {product.stock > 0 ? '+ Add' : 'Sold out'}
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
