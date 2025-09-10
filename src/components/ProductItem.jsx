import styles from './ProductItem.module.css'

function ProductItem({ product, addToCart }) {
  return (
    <div className={styles.card}>
      <h3>{product.name}</h3>
      <p>{product.price}$</p>
      <button onClick={() => addToCart(product)}>Добавить</button>
    </div>
  )
}

export default ProductItem
