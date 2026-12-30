import { useState } from 'react'

function Profile({ user, onSave }) {
  const [form, setForm] = useState({
    name: user.name || '',
    email: user.email || '',
    phone: user.phone || '',
    address: user.address || '',
  })

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSave({ ...user, ...form, name: form.name.trim(), address: form.address.trim() })
  }

  return (
    <section className="page-section account-page">
      <p className="eyebrow">YOUR ACCOUNT</p>
      <h1 className="account-title">Your profile</h1>
      <p className="section-description">Keep your contact details up to date.</p>
      <form className="profile-card" onSubmit={handleSubmit}>
        <div className="profile-avatar" aria-hidden="true">{(form.name || 'G').charAt(0).toUpperCase()}</div>
        <div className="profile-fields">
          <div className="form-field">
            <label htmlFor="profile-name">Full name</label>
            <input id="profile-name" name="name" value={form.name} onChange={handleChange} required />
          </div>
          <div className="form-field">
            <label htmlFor="profile-email">Email address</label>
            <input id="profile-email" name="email" type="email" value={form.email} readOnly />
          </div>
          <div className="form-field">
            <label htmlFor="profile-phone">Phone number</label>
            <input id="profile-phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="Add a phone number" />
          </div>
          <div className="form-field">
            <label htmlFor="profile-address">Delivery address</label>
            <textarea id="profile-address" name="address" value={form.address} onChange={handleChange} placeholder="Add your delivery address" rows="3" />
          </div>
          <button className="primary-button" type="submit">Save profile</button>
        </div>
      </form>
    </section>
  )
}

export default Profile
