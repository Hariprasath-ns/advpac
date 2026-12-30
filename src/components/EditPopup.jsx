import { useEffect, useState } from 'react'

const categories = ['Fruits', 'Vegetables', 'Dairy', 'Grains', 'Snacks']

function EditPopup({ product, onUpdate, onCancel }) {
  const [form, setForm] = useState({
    name: product.name,
    category: product.category,
    price: product.price,
    stock: product.stock,
    image: product.image,
  })
  const [formError, setFormError] = useState('')

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === 'Escape') onCancel()
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [onCancel])

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  function handleSubmit(event) {
    event.preventDefault()
    const price = Number(form.price)
    const stock = Number(form.stock)

    if (!form.name.trim() || !form.image.trim() || !form.category) {
      setFormError('Please complete every field.')
      return
    }
    if (!Number.isFinite(price) || price <= 0) {
      setFormError('Enter a price greater than zero.')
      return
    }
    if (!Number.isInteger(stock) || stock < 0) {
      setFormError('Stock must be a whole number of zero or more.')
      return
    }

    onUpdate({
      ...product,
      name: form.name.trim(),
      category: form.category,
      price,
      stock,
      image: form.image.trim(),
    })
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onCancel()
    }}>
      <section className="edit-modal" role="dialog" aria-modal="true" aria-labelledby="edit-title">
        <h2 id="edit-title">Edit product</h2>
        <p className="modal-description">Update the details for {product.name}.</p>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="edit-name">Product name</label>
              <input id="edit-name" name="name" value={form.name} onChange={handleChange} />
            </div>
            <div className="form-field">
              <label htmlFor="edit-category">Category</label>
              <select id="edit-category" name="category" value={form.category} onChange={handleChange}>
                {categories.map((category) => <option key={category}>{category}</option>)}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="edit-price">Price (₹)</label>
              <input id="edit-price" name="price" type="number" min="0.01" step="0.01" value={form.price} onChange={handleChange} />
            </div>
            <div className="form-field">
              <label htmlFor="edit-stock">Stock quantity</label>
              <input id="edit-stock" name="stock" type="number" min="0" step="1" value={form.stock} onChange={handleChange} />
            </div>
            <div className="form-field">
              <label htmlFor="edit-image">Image URL</label>
              <input id="edit-image" name="image" type="url" value={form.image} onChange={handleChange} />
            </div>
          </div>
          {formError && <p className="form-error" role="alert">{formError}</p>}
          <div className="modal-actions">
            <button className="secondary-button" type="button" onClick={onCancel}>Cancel</button>
            <button className="primary-button" type="submit">Update product</button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default EditPopup
