import { useState } from 'react';
import products from '../data/products';
import { useCart } from '../context/CartContext'; // ✅ import hook

function Products() {
  const { addToCart } = useCart(); // ✅ use global addToCart
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '10px' }}>🥦 Our Fresh Vegetables</h2>

      {/* 🔍 Search Bar */}
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <input
          type="text"
          placeholder="Search vegetables..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: '8px 12px',
            width: '250px',
            borderRadius: '6px',
            border: '1px solid #ccc',
            fontSize: '16px'
          }}
        />
      </div>

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '20px'
      }}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <div key={product.id} style={{
              border: '1px solid #ccc',
              borderRadius: '10px',
              padding: '15px',
              width: '220px',
              textAlign: 'center',
              boxShadow: '2px 2px 12px rgba(0,0,0,0.1)',
              backgroundColor: '#fff'
            }}>
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: '100%',
                  height: '140px',
                  objectFit: 'cover',
                  borderRadius: '6px'
                }}
              />
              <h3 style={{ margin: '10px 0 5px' }}>{product.name}</h3>
              <p style={{ margin: '5px 0', fontWeight: 'bold' }}>₹{product.price} / kg</p>
              <button
                onClick={() => {
                  addToCart(product);
                  alert(`${product.name} added to cart`);
                }}
                style={{
                  marginTop: '10px',
                  padding: '8px 12px',
                  backgroundColor: '#28a745',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Add to Cart
              </button>
            </div>
          ))
        ) : (
          <p style={{ textAlign: 'center', fontSize: '18px' }}>No vegetables found 😢</p>
        )}
      </div>
    </div>
  );
}

export default Products;
