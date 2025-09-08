import AddToCartButton from "./AddToCartButton";
import ProductRating from "./ProductRating";

function ProductCardWithImage({ name, price, image, inStock, rating, reviewsCount }) {
  return (
    <div className="product-card-with-image">
      {image && (
        <img src={image} alt={name} style={{ width: 150, height: 150, objectFit: "cover", borderRadius: 12, marginBottom: 12 }} />
      )}
      <h3>{name}</h3>
      <p style={{ fontWeight: 600, fontSize: '1.2em' }}>{price} €</p>
      <ProductRating rating={rating} reviewsCount={reviewsCount} />
      {inStock ? (
        <p style={{ color: "green", fontWeight: 500 }}>В наличии</p>
      ) : (
        <p style={{ color: "red", fontWeight: 500 }}>Нет в наличии</p>
      )}
      <AddToCartButton text="Купить" disabled={!inStock} />
    </div>
  );
}

export default ProductCardWithImage;