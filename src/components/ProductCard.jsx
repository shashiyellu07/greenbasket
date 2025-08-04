function ProductCard({ product }) {
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '8px',
      padding: '1rem',
      textAlign: 'center',
      width: '200px'
    }}>
      <img src={product.image} alt={product.name} style={{ width: '100%', borderRadius: '8px' }} />
      <h3>{product.name}</h3>
      <p>₹{product.price} / kg</p>
      <button style={{
        padding: '0.5rem 1rem',
        backgroundColor: 'green',
        color: 'white',
        border: 'none',
        borderRadius: '4px'
      }}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
