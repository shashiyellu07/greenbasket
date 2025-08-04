import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h1 style={{ fontSize: '2.5rem', color: '#28a745' }}>Welcome to Green Basket 🧺</h1>
      <p style={{ fontSize: '1.2rem', color: '#555', marginTop: '10px' }}>
        Your one-stop shop for farm-fresh vegetables.
      </p>
      <img
        src="https://images.unsplash.com/photo-1506806732259-39c2d0268443"
        alt="Fresh Vegetables"
        style={{ width: '80%', maxWidth: '600px', borderRadius: '15px', marginTop: '20px' }}
      />
      <br />
      <Link to="/products">
        <button
          style={{
            marginTop: '30px',
            padding: '12px 24px',
            fontSize: '1rem',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            transition: '0.3s',
          }}
        >
          SHOP NOW
        </button>
      </Link>
    </div>
  );
}

export default Home;
