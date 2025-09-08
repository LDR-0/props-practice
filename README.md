# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

Задание 1: Простая карточка товара (легкое)
Задача: Создайте компонент SimpleProductCard в файле src/components/SimpleProductCard.jsx
Props: name (название товара), price (цена)
Отобразите название товара как заголовок <h3>
Отобразите цену с символом рубля
Создайте 3 разных товара в App.jsx

Задание 2: Кнопка добавления в корзину (легкое)
Задача: Создайте компонент AddToCartButton.
Props: text (текст кнопки, по умолчанию "Добавить в корзину")
При клике на кнопку показывать alert с текстом "Товар добавлен в корзину!"

Задание 3: Карточка с изображением (средней сложности)
Задача: Создайте компонент ProductCardWithImage.
Props: name, price, image (ссылка на картинку), inStock (true/false)
Если товар в наличии - показать зеленый текст "В наличии"
Если товара нет - показать красный текст "Нет в наличии" и кнопку сделать неактивной
Добавьте кнопку "Купить"

Задание 4: Рейтинг товара (средней сложности)
Задача: Создайте компонент ProductRating.
Props: rating (число от 1 до 5), reviewsCount (количество отзывов)
Отобразите звездочки: ⭐ для рейтинга, ☆ для пустых звезд
Покажите количество отзывов в скобках, например: "⭐⭐⭐⭐☆ (245 отзывов)"
Используйте этот компонент в карточке товара из предыдущего задания

Задание 5: Информация о продавце (средней сложности)
Задача: Создайте компонент SellerInfo.
Props: seller (объект с полями: name, rating, reviewsCount, isVerified)
Если продавец верифицирован (isVerified: true) - показать зеленую галочку ✅​
Отобразите рейтинг продавца звездочками
Покажите количество отзывов о продавце

Задание 6: Список характеристик (сложное)
Задача: Создайте компонент ProductSpecifications.
Props: specifications (объект с характеристиками, например: {brand: "Apple", color: "Черный", memory: "128GB", screen: "6.1 дюйма"})
Переберите все свойства объекта и отобразите их в виде списка
Каждая характеристика должна быть в отдельной строке: "Бренд: Apple"

Задание 7: Полная карточка товара (сложное)
Задача: Создайте компонент FullProductCard, который объединяет все предыдущие компоненты.
Props: product (объект со всеми данными о товаре)
Используйте внутри компоненты: ProductCardWithImage, ProductRating, SellerInfo, ProductSpecifications
Добавьте кнопки "Добавить в корзину" и "Добавить в избранное"
Пример объекта товара:

const product = {
  name: "iPhone 15",
  price: 85000,
  image: "iphone15.jpg",
  inStock: true,
  rating: 4.8,
  reviewsCount: 1250,
  seller: {
    name: "TechStore",
    rating: 4.9,
    reviewsCount: 5680,
    isVerified: true
  },
  specifications: {
    brand: "Apple",
    color: "Черный",
    memory: "128GB",
    screen: "6.1 дюйма"
  }
};
​
Задание 8: Фильтр товаров (сложное)
Задача: Создайте компонент ProductFilter.
Props: categories (массив категорий), onCategorySelect (функция-коллбэк)
Отобразите все категории как кнопки
При клике на категорию вызывать onCategorySelect(categoryName)
В App.jsx создайте функцию, которая получает выбранную категорию и показывает alert

Задание 9: Корзина покупок (очень сложное)
Задача: Создайте компонент ShoppingCart.
Props: cartItems (массив объектов товаров в корзине), onQuantityChange (функция), onRemoveItem (функция)
Каждый товар в корзине имеет: id, name, price, quantity
Для каждого товара показать: название, цену, количество, кнопки "+" и "-" для изменения количества
Добавить кнопку "Удалить" для каждого товара
Показать общую сумму всех товаров внизу корзины

Задание 10: Страница каталога (максимально сложное)
Задача: Создайте компонент ProductCatalog.
Props: products (массив всех товаров), selectedCategory (выбранная категория), sortBy (критерий сортировки)
Отфильтруйте товары по выбранной категории
Отсортируйте товары (по цене, рейтингу, названию)
Отобразите каждый товар используя FullProductCard
Если товаров в категории нет - показать "Товары не найдены"
Добавьте пагинацию: показывать по 6 товаров на страницу
8. Пример структуры файлов для заданий

src/
├components/
│ ├── SimpleProductCard.jsx
│ ├── AddToCartButton.jsx
│ ├── ProductCardWithImage.jsx
│ ├── ProductRating.jsx
│ ├── SellerInfo.jsx
│ ├── ProductSpecifications.jsx
│ ├── FullProductCard.jsx
│ ├── ProductFilter.jsx
│ ├── ShoppingCart.jsx
│ └── ProductCatalog.jsx
├App.jsx
└main.jsx
