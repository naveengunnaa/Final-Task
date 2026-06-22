import React from 'react';
import { Link, Outlet, useSearchParams } from 'react-router-dom';

export default function Menu() {
  const [searchParams, setSearchParams] = useSearchParams();
  const dietFilter = searchParams.get('diet');

  return (
    <div style={{ display: 'flex', minHeight: '70vh' }}>
      Sidebar Sub-Menu 
      <aside style={{ width: '250px', background: '#f1f3f5', padding: '2rem' }}>
        <h3>Categories</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{ margin: '1rem 0' }}><Link to="/menu/starters" style={{ textDecoration: 'none', color: '#333' }}>🥗 Starters</Link></li>
          <li style={{ margin: '1rem 0' }}><Link to="/menu/mains" style={{ textDecoration: 'none', color: '#333' }}>🍔 Mains</Link></li>
          <li style={{ margin: '1rem 0' }}><Link to="/menu/desserts" style={{ textDecoration: 'none', color: '#333' }}>🍰 Desserts</Link></li>
        </ul>
        <hr />
        <h4>Quick Filters</h4>
        <button onClick={() => setSearchParams({ diet: 'vegan' })} style={{ marginRight: '0.5rem' }}>Vegan</button>
        <button onClick={() => setSearchParams({})}>Clear</button>
        {dietFilter && <p style={{ fontSize: '0.8rem', color: 'green' }}>Showing {dietFilter} friendly choices.</p>}
      </aside>

      {/* Main Layout Target Component for Nesting */}
      <main style={{ flex: 1, padding: '2rem' }}>
        <h2>Explore our Culinary Palette</h2>
        <p>Select a category from the left panel to browse options.</p>
        <Outlet /> 
      </main>
    </div>
  );
}