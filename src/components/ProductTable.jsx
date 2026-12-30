function ProductTable({ products, onEdit, onDelete }) {
  return (
    <div className="table-wrap">
      <table className="management-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>
                <div className="table-product">
                  <img src={product.image} alt="" />
                  <strong>{product.name}</strong>
                </div>
              </td>
              <td>{product.category}</td>
              <td>₹{Number(product.price).toFixed(2)}</td>
              <td>{product.stock}</td>
              <td>
                <div className="management-table-actions">
                  <button className="text-button" type="button" onClick={() => onEdit(product)}>Edit</button>
                  <button className="danger-button" type="button" onClick={() => onDelete(product)}>Delete</button>
                </div>
              </td>
            </tr>
          ))}
          {products.length === 0 && (
            <tr><td colSpan="5">No products to manage yet.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default ProductTable
