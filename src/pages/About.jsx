import React, { useRef } from 'react';

export default function About() {
  const storyRef = useRef(null);

  const scrollToStory = () => {
    storyRef.current.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ padding: '3rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1>About Our Kitchen</h1>
      <p>We combine traditional techniques with modern culinary arts.</p>
      <button onClick={scrollToStory} style={{ padding: '0.6rem 1.2rem', background: '#ff6b6b', color: '#fff', border: 'none', cursor: 'pointer', borderRadius: '4px' }}>
        Read Our Micro-Story
      </button>
      
      <div style={{ marginTop: '500px' }} ref={storyRef}>
        <h3>The Hidden Heritage</h3>
        <p>Our founder sourced ingredients from family-owned organic farms to ensure baseline elegance in every plate served.</p>
      </div>
    </div>
  );
}