import { useEffect, useState } from 'react'
import axios from 'axios'
import Header from './components/Header.jsx'
import Home from './components/Home.jsx'
import ProductList from './components/ProductList.jsx'
import ProductForm from './components/ProductForm.jsx'
import ProductTable from './components/ProductTable.jsx'
import Cart from './components/Cart.jsx'
import EditPopup from './components/EditPopup.jsx'
import SuccessPopup from './components/SuccessPopup.jsx'
import Footer from './components/Footer.jsx'
import LoginSignup from './components/LoginSignup.jsx'
import Orders from './components/Orders.jsx'
import Profile from './components/Profile.jsx'
import './App.css'

const PRODUCTS_URL = 'http://localhost:5000/products'
const USERS_URL = 'http://localhost:5000/users'
const ORDERS_URL = 'http://localhost:5000/orders'

function App() {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  const [user, setUser] = useState(null)
  const [orders, setOrders] = useState([])
  const [activePage, setActivePage] = useState('home')
  const [orderLoading, setOrderLoading] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  function loadOrders(currentUser) {
    axios.get(ORDERS_URL)
      .then((response) => {
        setOrders(response.data.filter((order) => String(order.userId) === String(currentUser.id)))
      })
      .catch(() => setErrorMessage('Could not load your orders. Please try again.'))
  }

  function loadProducts() {
    axios.get(PRODUCTS_URL)
      .then((response) => {
        setProducts(response.data)
        setErrorMessage('')
      })
      .catch(() => {
        setErrorMessage('Could not load products. Please start JSON Server on port 5000.')
      })
  }

  useEffect(() => {
    loadProducts()
  }, [])

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)

  function handleLogin(email, password) {
    return axios.get(USERS_URL, { params: { email } })
      .then((response) => {
        const foundUser = response.data.find((item) => item.password === password)
        if (!foundUser) throw new Error('Email or password is incorrect.')
        setUser(foundUser)
        setActivePage('home')
        loadOrders(foundUser)
        setErrorMessage('')
      })
  }

  function handleSignup(name, email, password) {
    return axios.get(USERS_URL, { params: { email } })
      .then((response) => {
        if (response.data.length > 0) throw new Error('An account with this email already exists.')
        return axios.post(USERS_URL, { name, email, password })
      })
      .then((response) => {
        setUser(response.data)
        setOrders([])
        setActivePage('home')
        setErrorMessage('')
      })
  }

  function handleLogout() {
    setUser(null)
    setCart([])
    setOrders([])
    setActivePage('home')
    setErrorMessage('')
  }

  function addToCart(product) {
    const currentItem = cart.find((item) => item.id === product.id)
    if ((currentItem ? currentItem.quantity : 0) >= product.stock) {
      setErrorMessage('You have added all available stock to your cart.')
      return
    }

    setCart((items) => {
      const existingItem = items.find((item) => item.id === product.id)
      if (existingItem) {
        return items.map((item) => (
          item.id === product.id
            ? { ...item, quantity: Math.min(product.stock, item.quantity + 1), stock: product.stock }
            : item
        ))
      }
      return [...items, { ...product, quantity: 1 }]
    })
    setErrorMessage('')
  }

  function changeCartQuantity(productId, change) {
    setCart((items) => items
      .map((item) => {
        if (item.id !== productId) return item
        const quantity = item.quantity + change
        return { ...item, quantity: Math.min(item.stock, quantity) }
      })
      .filter((item) => item.quantity > 0))
  }

  function removeFromCart(productId) {
    setCart((items) => items.filter((item) => item.id !== productId))
  }

  function placeOrder() {
    if (cart.length === 0 || !user || orderLoading) return

    setOrderLoading(true)
    const total = cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0)
    const newOrder = {
      userId: user.id,
      items: cart.map((item) => ({
        id: item.id,
        name: item.name,
        price: Number(item.price),
        quantity: item.quantity,
      })),
      total,
      date: new Date().toISOString(),
    }

    axios.post(ORDERS_URL, newOrder)
      .then((response) => {
        const stockUpdates = cart.map((item) => {
          const updatedProduct = { ...products.find((product) => product.id === item.id) }
          updatedProduct.stock -= item.quantity
          return axios.put(`${PRODUCTS_URL}/${item.id}`, updatedProduct)
            .then((result) => result.data)
        })
        return Promise.all(stockUpdates).then((updatedProducts) => ({
          order: response.data,
          products: updatedProducts,
        }))
      })
      .then((result) => {
        setProducts((items) => items.map((item) => (
          result.products.find((product) => product.id === item.id) || item
        )))
        setOrders((items) => [result.order, ...items])
        setCart([])
        setActivePage('orders')
        setSuccessMessage('Your order has been placed successfully!')
        setErrorMessage('')
      })
      .catch(() => setErrorMessage('Could not place your order. Please try again.'))
      .finally(() => setOrderLoading(false))
  }

  function updateProfile(updatedUser) {
    axios.put(`${USERS_URL}/${updatedUser.id}`, updatedUser)
      .then((response) => {
        setUser(response.data)
        setSuccessMessage('Your profile has been updated successfully!')
        setErrorMessage('')
      })
      .catch(() => setErrorMessage('Could not update your profile. Please try again.'))
  }

  function createProduct(product) {
    axios.post(PRODUCTS_URL, product)
      .then((response) => {
        setProducts((items) => [...items, response.data])
        setSuccessMessage('Product created successfully!')
        setErrorMessage('')
      })
      .catch(() => setErrorMessage('Could not create product. Please try again.'))
  }

  function updateProduct(product) {
    axios.put(`${PRODUCTS_URL}/${product.id}`, product)
      .then((response) => {
        const updatedProduct = response.data
        setProducts((items) => items.map((item) => (
          item.id === updatedProduct.id ? updatedProduct : item
        )))
        setCart((items) => items
          .map((item) => (
            item.id === updatedProduct.id
              ? { ...updatedProduct, quantity: Math.min(item.quantity, updatedProduct.stock) }
              : item
          ))
          .filter((item) => item.quantity > 0))
        setEditingProduct(null)
        setSuccessMessage('Product updated successfully!')
        setErrorMessage('')
      })
      .catch(() => setErrorMessage('Could not update product. Please try again.'))
  }

  function deleteProduct(product) {
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) return

    axios.delete(`${PRODUCTS_URL}/${product.id}`)
      .then(() => {
        setProducts((items) => items.filter((item) => item.id !== product.id))
        setCart((items) => items.filter((item) => item.id !== product.id))
        setSuccessMessage('Product deleted successfully!')
        setErrorMessage('')
      })
      .catch(() => setErrorMessage('Could not delete product. Please try again.'))
  }

  return (
    <>
      {!user ? (
        <LoginSignup onLogin={handleLogin} onSignup={handleSignup} />
      ) : (
        <>
          <Header
            cartCount={cartCount}
            userName={user.name}
            activePage={activePage}
            onNavigate={setActivePage}
            onLogout={handleLogout}
          />
          <main>
            {errorMessage && <p className="notice notice-error app-notice" role="alert">{errorMessage}</p>}
            {activePage === 'home' && <Home onShopNow={() => setActivePage('products')} />}
            {activePage === 'products' && (
              <>
                <section className="shop-section page-section" id="products">
                  <div className="section-heading">
                    <div>
                      <p className="eyebrow">GOOD FOOD, GOOD MOOD</p>
                      <h2>Shop fresh picks</h2>
                      <p className="section-description">Everyday essentials, handpicked for your home.</p>
                    </div>
                  </div>
                  <div className="shop-layout">
                    <ProductList products={products} onAddToCart={addToCart} />
                    <Cart
                      items={cart}
                      onChangeQuantity={changeCartQuantity}
                      onRemove={removeFromCart}
                      onPlaceOrder={placeOrder}
                      orderLoading={orderLoading}
                    />
                  </div>
                </section>
                <section className="management-section page-section" id="manage">
                  <div className="section-heading">
                    <div>
                      <p className="eyebrow">YOUR STORE, YOUR WAY</p>
                      <h2>Product management</h2>
                      <p className="section-description">Add new items or keep your product list up to date.</p>
                    </div>
                  </div>
                  <ProductForm onCreate={createProduct} />
                  <ProductTable products={products} onEdit={setEditingProduct} onDelete={deleteProduct} />
                </section>
              </>
            )}
            {activePage === 'orders' && <Orders orders={orders} />}
            {activePage === 'profile' && <Profile user={user} onSave={updateProfile} />}
          </main>
          <Footer />
        </>
      )}
      {editingProduct && (
        <EditPopup
          product={editingProduct}
          onUpdate={updateProduct}
          onCancel={() => setEditingProduct(null)}
        />
      )}
      {successMessage && (
        <SuccessPopup
          message={successMessage}
          onClose={() => setSuccessMessage('')}
        />
      )}
    </>
  )
}

export default App
