import React from 'react';

function About() {
  return (
    <div className="fade-in error-state">
      <h2 style={{color: 'var(--accent-gold)', marginBottom: '1rem'}}>⚜️ The Golden Directive</h2>
      <p style={{color: 'var(--text-muted)', maxWidth: '600px', lineHeight: '1.6'}}>
        An elite architectural blueprint engineered with zero visual bloat. Powered by full React single-page routing structures, reactive micro-state management, and encrypted runtime memory controls.
      </p>
    </div>
  );
}
export default About;