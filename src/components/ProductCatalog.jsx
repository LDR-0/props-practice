import React, { useState } from "react";
import FullProductCard from "./FullProductCard";

function ProductCatalog({ products, selectedCategory, sortBy }) {
  const [page, setPage] = useState(1);
  const pageSize = 6;

  let filtered = selectedCategory
    ? products.filter((p) => p.category === selectedCategory)
    : products;

  if (sortBy === "price") {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sortBy === "rating") {
    filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  } else if (sortBy === "name") {
    filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  }

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div style={{width: '100%'}}>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 24, justifyContent: 'center'}}>
        {paginated.length === 0 ? (
          <div style={{fontWeight: 600, fontSize: '1.2em', margin: '2em'}}>Товары не найдены</div>
        ) : (
          paginated.map((product) => (
            <FullProductCard key={product.id || product.name} product={product} />
          ))
        )}
      </div>
      {totalPages > 1 && (
        <div style={{display: 'flex', gap: 8, justifyContent: 'center', margin: '2em 0'}}>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              style={{
                background: page === i + 1 ? '#6366f1' : '#e0e7ff',
                color: page === i + 1 ? '#fff' : '#6366f1',
                border: 'none',
                borderRadius: 6,
                padding: '0.5em 1em',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductCatalog;
