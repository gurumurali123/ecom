function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-icon" aria-hidden="true">
        {product.icon}
      </div>
      <h2>{product.name}</h2>
      <p className="product-category">{product.category}</p>
      <p className="product-price">${product.price}</p>
    </article>
  )
}

export default ProductCard
