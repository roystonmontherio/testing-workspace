import React from 'react';
import './App.css';

function App() {
  const products = [
    {
      id: 1,
      name: 'Pro Running Shoes',
      price: '$129.99',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80',
    },
    {
      id: 2,
      name: 'Official Match Basketball',
      price: '$49.99',
      image: 'https://images.unsplash.com/photo-1519861531473-920026076da0?w=500&q=80',
    },
    {
      id: 3,
      name: 'Adjustable Dumbbell Set',
      price: '$199.99',
      image: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=500&q=80',
    },
    {
      id: 4,
      name: 'Carbon Fiber Tennis Racket',
      price: '$159.99',
      image: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=500&q=80',
    },
  ];

  return (
    <div className="app-container">
      {/* Navigation */}
      <header className="header">
        <div className="logo">ActiveGear<span>.</span></div>
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Elevate Your Game</h1>
          <p>Premium sports equipment for athletes of all levels. Push your limits with our top-tier gear.</p>
          <a href="#products" className="cta-button">Shop Collection</a>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="products-section">
        <h2>Featured Equipment</h2>
        <div className="products-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image-container">
                <img src={product.image} alt={product.name} className="product-image" />
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="price">{product.price}</p>
                <button className="add-to-cart">View Details</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="about-container">
          <h2>Why Choose ActiveGear?</h2>
          <p>
            Founded in 2010, ActiveGear has been dedicated to providing athletes with the highest quality sports equipment. 
            We believe that the right gear can make all the difference in your performance. Whether you're a weekend warrior 
            or a seasoned professional, we have what you need to succeed.
          </p>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>ActiveGear.</h3>
            <p>123 Sports Avenue<br />Athletics City, AC 12345</p>
          </div>
          <div className="footer-section">
            <h3>Contact Us</h3>
            <p>Email: support@activegear.com<br />Phone: (555) 123-4567</p>
          </div>
          <div className="footer-section">
            <h3>Follow Us</h3>
            <div className="social-links">
              <a href="#">Instagram</a>
              <a href="#">Twitter</a>
              <a href="#">Facebook</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} ActiveGear. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
