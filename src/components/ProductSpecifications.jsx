function ProductSpecifications({ specifications }) {
  return (
    <ul className="product-specifications">
      {Object.entries(specifications).map(([key, value]) => (
        <li key={key}>
          {key.charAt(0).toUpperCase() + key.slice(1)}: {value}
        </li>
      ))}
    </ul>
  );
}

export default ProductSpecifications;
