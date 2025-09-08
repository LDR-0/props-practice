import React, { useState } from 'react'
import SimpleProductCard from './components/SimpleProductCard'
import AddToCartButton from './components/AddToCartButton'
import ProductCardWithImage from './components/ProductCardWithImage'
import ProductRating from './components/ProductRating'
import SellerInfo from './components/SellerInfo'
import ProductSpecifications from './components/ProductSpecifications'
import FullProductCard from './components/FullProductCard'
import ProductFilter from './components/ProductFilter'
import Test from './components/Test'
import ProductCatalog from './components/ProductCatalog'

function App() {
  const product = {
    name: "iPhone 15",
    price: 1100,
    image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-model-unselect-gallery-1-202309?wid=512&hei=512&fmt=jpeg&qlt=95&.v=1692923778665",
    inStock: true,
    rating: 0.8,
    reviewsCount: 1250,
    seller: {
      name: "TechStore",
      rating: 4.9,
      reviewsCount: 5680,
      isVerified: true
    },
    specifications: {
      brand: "Apple",
      color: "Black",
      memory: "128GB",
      screen: "6.1 дюйма"
    }
  }
  const categories = ["Смартфоны", "Ноутбуки", "Наушники", "Аксессуары"];
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortBy, setSortBy] = useState("price");
  const catalogProducts = [
    {
      id: 1,
      name: "Свинина по-пекински",
      price: 1100,
      image: "https://avatars.mds.yandex.net/i?id=a2edd3a9b29934560b18e25e8e9f5353555a7972-3717621-images-thumbs&n=13",
      inStock: true,
      rating: 4.8,
      reviewsCount: 1250,
      category: "Смартфоны",
      seller: { name: "Peppa", rating: 1.1, reviewsCount: 5680, isVerified: true },
      specifications: { brand: "Apple", color: "Black", memory: "128GB", screen: "6.1 дюйма" },
    },
    {
      id: 2,
      name: "Свиной шашлык",
      price: 1400,
      image: "https://avatars.mds.yandex.net/i?id=a6d94ae0cb8d073b02e37693d5b60cc98805bc72-12932351-images-thumbs&n=13",
      inStock: true,
      rating: 1.6,
      reviewsCount: 900,
      category: "Ноутбуки",
      seller: { name: "George", rating: 2.1, reviewsCount: 5680, isVerified: true },
      specifications: { brand: "Apple", color: "Midnight", memory: "256GB", screen: "15.3 дюйма" },
    },
    {
      id: 3,
      name: "Азу по-татарски",
      price: 250,
      image: "https://avatars.mds.yandex.net/i?id=0327ace10a3126ba6e47b6cf355e7f6e5e53e68f-4117687-images-thumbs&n=13",
      inStock: false,
      rating: 1.2,
      reviewsCount: 500,
      category: "Наушники",
      seller: { name: "DadPig", rating: 4.9, reviewsCount: 5680, isVerified: true },
      specifications: { brand: "Apple", color: "White", memory: "-", screen: "-" },
    },
    {
      id: 4,
      name: "Бургер",
      price: 600,
      image: "https://avatars.mds.yandex.net/i?id=f7bcd55b5c4cb5045ae21ad1670aa7e05cd0ae9c-3780783-images-thumbs&n=13",
      inStock: true,
      rating: 3.4,
      reviewsCount: 820,
      category: "Смартфоны",
      seller: { name: "MomPig", rating: 4.1, reviewsCount: 2100, isVerified: true },
      specifications: { brand: "Google", color: "Charcoal", memory: "128GB", screen: "6.1 дюйма" },
    },
    {
      id: 5,
      name: "Пельмени со свининой",
      price: 400,
      image: "https://avatars.mds.yandex.net/i?id=65485e006a13967e5d9b34ddd13467026a668a3d-5234839-images-thumbs&n=13",
      rating: 4.7,
      reviewsCount: 300,
      category: "Наушники",
      seller: { name: "GrandPaPig", rating: 6.8, reviewsCount: 3200, isVerified: true },
      specifications: { brand: "Sony", color: "Black", memory: "-", screen: "-" },
    },
    {
      id: 6,
      name: "Свиные ребра в духовке",
      price: 120,
      image: "https://avatars.mds.yandex.net/i?id=d85f53cefb171b26336d7881e8764353581e802a-5553205-images-thumbs&n=13https://avatars.mds.yandex.net/i?id=d85f53cefb171b26336d7881e8764353581e802a-5553205-images-thumbs&n=13",
      inStock: true,
      rating: 4.1,
      reviewsCount: 150,
      category: "Аксессуары",
      seller: { name: "GrandmaPig", rating: 4.8, reviewsCount: 1200, isVerified: true },
      specifications: { brand: "Logitech", color: "Graphite", memory: "-", screen: "-" },
    },
  ];

  function handleCategorySelect(categoryName) {
    alert(`Вы выбрали категорию: ${categoryName}`);
  }

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      textAlign: 'center',
      width: '100vw',
      boxSizing: 'border-box',
    }}>
      <h2 style={{width: '100%', textAlign: 'center'}}>SimpleProductCard</h2>
      <div style={{display: 'flex', gap: 24, justifyContent: 'center', width: '100%'}}>
        <SimpleProductCard name="iPhone 15" price={1100} />
        <SimpleProductCard name="MacBook Air" price={1400} />
        <SimpleProductCard name="AirPods Pro" price={250} />
      </div>

      <h2 style={{width: '100%', textAlign: 'center'}}>AddToCartButton</h2>
      <div style={{display: 'flex', gap: 24, justifyContent: 'center', width: '100%'}}>
        <AddToCartButton />
        <AddToCartButton text="Buy Skyrim" />
      </div>

      <h2 style={{width: '100%', textAlign: 'center'}}>ProductCardWithImage</h2>
      <div style={{display: 'flex', gap: 24, justifyContent: 'center', width: '100%'}}>
        <ProductCardWithImage
          name={product.name}
          price={product.price}
          image={product.image}
          inStock={product.inStock}
          rating={product.rating}
          reviewsCount={product.reviewsCount}
        />
        <ProductCardWithImage
          name={product.name}
          price={product.price}
          image={product.image}
          inStock={false}
          rating={product.rating}
          reviewsCount={product.reviewsCount}
        />
      </div>

      <h2 style={{width: '100%', textAlign: 'center'}}>ProductRating</h2>
      <div style={{display: 'flex', justifyContent: 'center', width: '100%'}}>
        <ProductRating rating={product.rating} reviewsCount={product.reviewsCount} />
      </div>

      <h2 style={{width: '100%', textAlign: 'center'}}>SellerInfo</h2>
      <div style={{display: 'flex', justifyContent: 'center', width: '100%'}}>
        <SellerInfo seller={product.seller} />
      </div>

      <h2 style={{width: '100%', textAlign: 'center'}}>ProductSpecifications</h2>
      <div style={{display: 'flex', justifyContent: 'center', width: '100%'}}>
        <ProductSpecifications specifications={product.specifications} />
      </div>

      <h2 style={{width: '100%', textAlign: 'center'}}>FullProductCard</h2>
      <div style={{display: 'flex', justifyContent: 'center', width: '100%'}}>
        <FullProductCard product={product} />
      </div>

      <h2 style={{width: '100%', textAlign: 'center'}}>ProductFilter</h2>
      <ProductFilter categories={categories} onCategorySelect={handleCategorySelect} />

      <Test test={() => handleCategorySelect("test")}/>

      <h2 style={{width: '100%', textAlign: 'center'}}>ProductCatalog</h2>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%'}}>
        <div style={{marginBottom: 16}}>
          <span style={{marginRight: 8}}>Сортировать по:</span>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
            <option value="price">Цене</option>
            <option value="rating">Рейтингу</option>
            <option value="name">Названию</option>
          </select>
        </div>
        <ProductFilter categories={categories} onCategorySelect={cat => setSelectedCategory(cat)} />
        <ProductCatalog products={catalogProducts} selectedCategory={selectedCategory} sortBy={sortBy} />
      </div>
    </div>
  )
}

export default App
