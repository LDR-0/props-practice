import React from "react";

function ProductFilter({ categories, onCategorySelect }) {
  return (
    <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', margin: '1em 0' }}>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onCategorySelect(cat)}
          style={{
            background: 'linear-gradient(90deg, #6366f1 60%, #818cf8 100%)',
            color: '#fff',
            border: 'none',
            borderRadius: 8,
            padding: '0.7em 1.5em',
            fontSize: '1em',
            fontWeight: 600,
            cursor: 'pointer',
            boxShadow: '0 2px 8px 0 #6366f133',
            transition: 'background 0.2s, transform 0.2s',
          }}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default ProductFilter;
