import React from 'react';

export default function GlossaryList({ terms }) {
  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', fontFamily: 'Arial' }}>
      <h2>Список терминов</h2>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {terms.map((term) => (
          <li key={term.id} style={{ marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
            <h3 style={{ margin: '0 0 5px 0' }}>{term.word}</h3>
            <p style={{ margin: 0 }}>{term.definition}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}