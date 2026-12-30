import { useState } from 'react'
import ProductCard from './ProductCard.jsx'

const categories = ['All', 'Fruits', 'Vegetables', 'Dairy', 'Grains', 'Snacks']

function ProductList({ products, onAddToCart }) {
  const [searchText, setSearchText] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const visibleProducts = products.filter((product) => {
    const matchesName = product.name.toLowerCase().includes(searchText.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
    return matchesName && matchesCategory
  })

  return (
    <div className="product-list">
      <div className="product-tools">
        <input
          type="search"
          aria-label="Search products"
          placeholder="Search your favourites..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
        <select
          aria-label="Filter by category"
          value={selectedCategory}
          onChange={(event) => setSelectedCategory(event.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>{category === 'All' ? 'All categories' : category}</option>
          ))}
        </select>
      </div>
      {visibleProducts.length > 0 ? (
        <div className="product-grid">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
      ) : (
        <p className="empty-products">No products match your search. Try a different name or category.</p>
      )}
    </div>
  )
}

export default ProductList
