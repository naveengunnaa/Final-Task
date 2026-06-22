import React from 'react';
import { useForm } from '../hooks/useForm';

const validateContact = (values) => {
  let errors = {};
  if (!values.name) errors.name = 'Name is required';
  if (!values.email) {
    errors.email = 'Email is required';
  } else if (!/\S+@\S+\.\S+/.test(values.email)) {
    errors.email = 'Invalid Email Address';
  }
  return errors;
};

export default function Contact() {
  const { values, errors, handleChange, handleValidation } = useForm({ name: '', email: '', note: '' }, validateContact);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (handleValidation()) {
      alert(`Thank you ${values.name}! We've logged your request.`);
    }
  };

  return (
    <div style={{ padding: '3rem', maxWidth: '500px', margin: '0 auto' }}>
      <h2>Connect with our Concierge</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
        <div>
          <label>Name</label>
          <input type="text" name="name" value={values.name} onChange={handleChange} style={{ width: '100%', padding: '0.5rem' }} />
          {errors.name && <span style={{ color: 'red', fontSize: '0.8rem' }}>{errors.name}</span>}
        </div>
        <div>
          <label>Email</label>
          <input type="email" name="email" value={values.email} onChange={handleChange} style={{ width: '100%', padding: '0.5rem' }} />
          {errors.email && <span style={{ color: 'red', fontSize: '0.8rem' }}>{errors.email}</span>}
        </div>
        <div>
          <label>Message</label>
          <textarea name="note" value={values.note} onChange={handleChange} style={{ width: '100%', padding: '0.5rem' }} />
        </div>
        <button type="submit" style={{ padding: '0.7rem', background: '#333', color: '#fff', border: 'none', cursor: 'pointer' }}>Send Message</button>
      </form>
    </div>
  );
}