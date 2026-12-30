import { useState } from 'react'

const emptyForm = {
  name: '',
  category: 'Fruits',
  price: '',
  stock: '',
  image: '',
}
const categories = ['Fruits', 'Vegetables', 'Dairy', 'Grains', 'Snacks']

function ProductForm({ onCreate }) {
  const [form, setForm] = useState(emptyForm)
  const [formError, setFormError] = useState('')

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

    onCreate({
      name: form.name.trim(),
      category: form.category,
      price,
      stock,
      image: form.image.trim(),
    })
    setForm(emptyForm)
    setFormError('')
  }

  return (
    <form className="management-form" onSubmit={handleSubmit}>
      <h3>Add a product</h3>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="new-name">Product name</label>
          <input id="new-name" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Green grapes" />
        </div>
        <div className="form-field">
          <label htmlFor="new-category">Category</label>
          <select id="new-category" name="category" value={form.category} onChange={handleChange}>
            {categories.map((category) => <option key={category}>{category}</option>)}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="new-price">Price (₹)</label>
          <input id="new-price" name="price" type="number" min="0.01" step="0.01" value={form.price} onChange={handleChange} placeholder="0.00" />
        </div>
        <div className="form-field">
          <label htmlFor="new-stock">Stock quantity</label>
          <input id="new-stock" name="stock" type="number" min="0" step="1" value={form.stock} onChange={handleChange} placeholder="0" />
        </div>
        <div className="form-field">
          <label htmlFor="new-image">Image URL</label>
          <input id="new-image" name="image" type="url" value={form.image} onChange={handleChange} placeholder="https://..." />
        </div>
      </div>
      {formError && <p className="form-error" role="alert">{formError}</p>}
      <button className="primary-button form-submit" type="submit">+ Create product</button>
    </form>
  )
}

export default ProductForm
