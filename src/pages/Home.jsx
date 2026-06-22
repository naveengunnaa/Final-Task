import React, { useState, useEffect } from 'react';

export default function Home() {
  const [deal, setDeal] = useState('Loading daily special...');

  useEffect(() => {
    // Simulating API Call
    const timer = setTimeout(() => {
      setDeal('🔥 20% OFF on all Truffle dishes today only!');
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{ padding: '3rem', textAlign: 'center', background: '#fafafa', minHeight: '60vh' }}>
      <h1 style={{ fontSize: '3rem', color: '#222' }}>Welcome to BistroHub</h1>
      <p style={{ fontSize: '1.2rem', color: '#666' }}>Crafting culinary experiences since 1998.</p>
      <div style={{ margin: '2rem auto', padding: '1rem', background: '#ffe3e3', color: '#c92a2a', borderRadius: '8px', maxWidth: '500px', fontWeight: 'bold' }}>
        {deal}
      </div>
    </div>
  );
}