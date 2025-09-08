import ProductRating from "./ProductRating";

function SellerInfo({ seller }) {
  return (
    <div className="seller-info">
      <span style={{ fontWeight: 600 }}>
        {seller.name} {seller.isVerified && <span style={{color: 'green', fontSize: '1.2em'}}>✅</span>}
      </span>
      <div>
        <ProductRating rating={seller.rating} reviewsCount={seller.reviewsCount} />
      </div>
    </div>
  );
}

export default SellerInfo;
