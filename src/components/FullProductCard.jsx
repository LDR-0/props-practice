import ProductCardWithImage from "./ProductCardWithImage";
import ProductRating from "./ProductRating";
import SellerInfo from "./SellerInfo";
import ProductSpecifications from "./ProductSpecifications";
import AddToCartButton from "./AddToCartButton";

function FullProductCard({ product }) {
  return (
    <div style={{
      background: 'linear-gradient(120deg, #f1f5f9 60%, #c7d2fe 100%)',
      borderRadius: 18,
      boxShadow: '0 4px 24px 0 rgba(99,102,241,0.08)',
      padding: '2rem',
      margin: '2rem auto',
      maxWidth: 400,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 18,
    }}>
      <ProductCardWithImage
        name={product.name}
        price={product.price}
        image={product.image}
        inStock={product.inStock}
        rating={product.rating}
        reviewsCount={product.reviewsCount}
      />
      <ProductRating rating={product.rating} reviewsCount={product.reviewsCount} />
      <SellerInfo seller={product.seller} />
      <ProductSpecifications specifications={product.specifications} />
      <div style={{display: 'flex', gap: 16, marginTop: 16}}>
        <AddToCartButton text="Добавить в корзину" disabled={!product.inStock} />
        <button style={{background: '#fff', color: '#6366f1', border: '2px solid #6366f1', fontWeight: 600, borderRadius: 8, padding: '0.7em 1.5em', cursor: 'pointer'}}>
          Добавить в избранное
        </button>
      </div>
    </div>
  );
}

export default FullProductCard;
