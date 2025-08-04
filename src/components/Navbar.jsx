import { Link } from 'react-router-dom';
import { useState } from 'react';

function Navbar() {
  const [hovered, setHovered] = useState(null);

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/products', label: 'Products' },
    { path: '/checkout', label: 'Checkout' },
  ];

  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>
        <Link to="/" style={styles.link}>GreenBasket 🧺</Link>
      </div>
      <div style={styles.navLinks}>
        {navItems.map((item, index) => (
          <Link
            key={item.path}
            to={item.path}
            style={{
              ...styles.link,
              ...(hovered === index ? styles.hoveredLink : {})
            }}
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#28a745',
    padding: '10px 20px',
    color: 'white',
    boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
  },
  logo: {
    fontSize: '20px',
    fontWeight: 'bold'
  },
  navLinks: {
    display: 'flex',
    gap: '20px'
  },
  link: {
    textDecoration: 'none',
    color: 'white',
    fontWeight: '500',
    fontSize: '16px',
    transition: 'color 0.2s, background-color 0.2s',
    padding: '6px 10px',
    borderRadius: '5px'
  },
  hoveredLink: {
    backgroundColor: 'white',
    color: '#28a745'
  }
};

export default Navbar;
