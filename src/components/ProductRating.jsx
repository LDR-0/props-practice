function ProductRating({ rating, reviewsCount }) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(i <= Math.round(rating) ? "⭐" : "☆");
  }
  return (
    <span>
      {stars.join("")}
      {` (${reviewsCount} отзывов)`}
    </span>
  );
}

export default ProductRating;
