import { useState } from 'react'

function LoginSignup({ onLogin, onSignup }) {
  const [isSignup, setIsSignup] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
    setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (isSignup && !form.name.trim()) {
      setError('Please enter your name.')
      return
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setLoading(true)
    const request = isSignup
      ? onSignup(form.name.trim(), form.email.trim().toLowerCase(), form.password)
      : onLogin(form.email.trim().toLowerCase(), form.password)

    request
      .catch((requestError) => {
        setError(requestError.message || 'Could not connect to Grozo. Check that JSON Server is running.')
      })
      .finally(() => setLoading(false))
  }

  function switchForm() {
    setIsSignup(!isSignup)
    setForm({ name: '', email: '', password: '' })
    setError('')
  }

  return (
    <main className="auth-page">
      <section className="auth-showcase">
        <button className="brand auth-brand" type="button" onClick={() => setIsSignup(false)}>
          <span className="brand-mark" aria-hidden="true">g</span>
          grozo<span className="brand-period">.</span>
        </button>
        <div className="auth-showcase-copy">
          <p className="hero-kicker"><span className="hero-dot" /> FRESH FROM LOCAL FARMS</p>
          <h1>Good food<br />starts here.</h1>
          <p>Everyday groceries, carefully picked and ready for your table.</p>
        </div>
        <img
          className="auth-image"
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1100&q=85"
          alt="Fresh produce at a grocery market"
        />
        <p className="auth-showcase-note">Fresh finds for everyday life.</p>
      </section>
      <section className="auth-form-side">
        <div className="auth-card">
          <p className="eyebrow">{isSignup ? 'YOUR FRESH START' : 'WELCOME BACK'}</p>
          <h2>{isSignup ? 'Create your account' : 'Sign in to Grozo'}</h2>
          <p className="auth-subtitle">
            {isSignup ? 'A few details and you’re ready to shop.' : 'Sign in to shop your everyday favourites.'}
          </p>
          <form onSubmit={handleSubmit}>
            {isSignup && (
              <div className="form-field auth-field">
                <label htmlFor="auth-name">Your name</label>
                <input id="auth-name" name="name" autoComplete="name" value={form.name} onChange={handleChange} placeholder="e.g. Priya Sharma" required />
              </div>
            )}
            <div className="form-field auth-field">
              <label htmlFor="auth-email">Email address</label>
              <input id="auth-email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
            </div>
            <div className="form-field auth-field">
              <label htmlFor="auth-password">Password</label>
              <input id="auth-password" name="password" type="password" autoComplete={isSignup ? 'new-password' : 'current-password'} value={form.password} onChange={handleChange} placeholder="At least 6 characters" minLength="6" required />
            </div>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="primary-button auth-submit" type="submit" disabled={loading}>
              {loading ? 'Please wait...' : isSignup ? 'Create account' : 'Sign in'}
            </button>
          </form>
          <p className="auth-switch">
            {isSignup ? 'Already have an account?' : 'New to Grozo?'}
            <button type="button" onClick={switchForm}>
              {isSignup ? 'Sign in' : 'Create an account'}
            </button>
          </p>
          <p className="auth-demo-note">Demo project: account data is stored locally in the JSON Server database.</p>
        </div>
      </section>
    </main>
  )
}

export default LoginSignup
