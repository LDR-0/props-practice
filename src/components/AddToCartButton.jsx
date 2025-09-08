function AddToCartButton({ text = "Добавить в корзину", disabled }) {
  const handleClick = () => {
    if (!disabled) {
      alert("Товар добавлен в корзину!");
    }
  };
  return (
    <button onClick={handleClick} disabled={disabled}>{text}</button>
  );
}

export default AddToCartButton;
