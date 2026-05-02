import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X, Instagram, Facebook, Twitter, ChevronRight, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

const products = [
  { id: 1, name: 'Velvet Rose Gown', price: 12900, category: 'Apparel', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop' },
  { id: 2, name: 'Golden Silk Scarf', price: 3500, category: 'Accessories', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop' },
  { id: 3, name: 'Pearl Drop Earrings', price: 8500, category: 'Jewelry', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&auto=format&fit=crop' },
  { id: 4, name: 'Blush Leather Handbag', price: 15000, category: 'Accessories', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&auto=format&fit=crop' },
  { id: 5, name: 'Satin Evening Heels', price: 9800, category: 'Apparel', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&auto=format&fit=crop' },
  { id: 6, name: 'Diamond Tennis Bracelet', price: 45000, category: 'Jewelry', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&auto=format&fit=crop' },
  { id: 7, name: 'Rose Quartz Necklace', price: 12000, category: 'Jewelry', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop' },
  { id: 8, name: 'Lace Cocktail Dress', price: 18500, category: 'Apparel', image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&auto=format&fit=crop' },
  { id: 9, name: 'Cashmere Wrap Cardigan', price: 7200, category: 'Apparel', image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&auto=format&fit=crop' },
  { id: 10, name: 'Ivory Clutch Bag', price: 6500, category: 'Accessories', image: '/ivory-clutch.png' },
  { id: 11, name: 'Gold Rimmed Sunglasses', price: 4200, category: 'Accessories', image: '/gold-sunglasses.png' },
  { id: 12, name: 'Crystal Hair Pin Set', price: 2800, category: 'Jewelry', image: 'https://placehold.co/800x800/f5f5f5/333333?text=Crystal+Hair+Pin' },
];

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [filter, setFilter] = useState('All');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const filteredProducts = filter === 'All' ? products : products.filter(p => p.category === filter);

  const addToCart = (product) => {
    setCart([...cart, product]);
    setIsCartOpen(true);
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const cartTotal = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="menu-icon" onClick={() => setIsMenuOpen(true)}>
            <Menu />
          </div>
          <div className="logo">
            ARTISAN CO.
          </div>
          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#shop">Shop</a>
            <a href="#about">Our Story</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="nav-actions">
            <Search className="nav-icon" />
            <div className="cart-trigger" onClick={() => setIsCartOpen(true)}>
              <ShoppingBag className="nav-icon" />
              {cart.length > 0 && <span className="cart-count">{cart.length}</span>}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            className="mobile-menu"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween' }}
          >
            <div className="mobile-menu-header">
              <div className="logo">ARTISAN CO.</div>
              <X onClick={() => setIsMenuOpen(false)} />
            </div>
            <div className="mobile-links">
              <a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a>
              <a href="#shop" onClick={() => setIsMenuOpen(false)}>Shop</a>
              <a href="#about" onClick={() => setIsMenuOpen(false)}>Our Story</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <header id="home" className="hero">
        <div className="hero-content">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Curated Elegance
          </motion.h2>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            THE SUMMER COLLECTION
          </motion.h1>
          <motion.button 
            className="cta-button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            onClick={() => document.getElementById('shop').scrollIntoView()}
          >
            SHOP NOW
          </motion.button>
        </div>
      </header>

      {/* Shop Section */}
      <section id="shop" className="shop-section">
        <div className="section-header">
          <h2>Our Products</h2>
          <div className="filter-bar">
            {['All', 'Apparel', 'Accessories', 'Jewelry'].map(cat => (
              <button 
                key={cat} 
                className={filter === cat ? 'active' : ''} 
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="product-grid">
          {filteredProducts.map(product => (
            <motion.div 
              key={product.id} 
              className="product-card"
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="product-image-container">
                <img src={product.image} alt={product.name} />
                <button className="add-to-cart-overlay" onClick={() => addToCart(product)}>
                  Add to Cart
                </button>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="product-category">{product.category}</p>
                <p className="product-price">₹{product.price.toLocaleString()}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              className="cart-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
            />
            <motion.div 
              className="cart-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween' }}
            >
              <div className="cart-header">
                <h2>Your Shopping Bag ({cart.length})</h2>
                <X className="close-cart" onClick={() => setIsCartOpen(false)} />
              </div>
              <div className="cart-items">
                {cart.length === 0 ? (
                  <div className="empty-cart">
                    <p>Your bag is currently empty.</p>
                    <button className="continue-shopping" onClick={() => setIsCartOpen(false)}>
                      Continue Shopping
                    </button>
                  </div>
                ) : (
                  cart.map((item, index) => (
                    <div key={index} className="cart-item">
                      <img src={item.image} alt={item.name} />
                      <div className="cart-item-details">
                        <h4>{item.name}</h4>
                        <p>₹{item.price.toLocaleString()}</p>
                        <button className="remove-item" onClick={() => removeFromCart(index)}>Remove</button>
                      </div>
                    </div>
                  ))
                )}
              </div>
              {cart.length > 0 && (
                <div className="cart-footer">
                  <div className="total">
                    <span>Total</span>
                    <span>₹{cartTotal.toLocaleString()}</span>
                  </div>
                  <button className="checkout-button">PROCEED TO CHECKOUT</button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="main-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <h2 className="logo">ARTISAN CO.</h2>
            <p>Elegance in every stitch, brilliance in every detail.</p>
            <div className="social-links">
              <Instagram />
              <Facebook />
              <Twitter />
            </div>
          </div>
          <div className="footer-links">
            <h4>Support</h4>
            <a href="#">Shipping Policy</a>
            <a href="#">Returns & Exchanges</a>
            <a href="#">FAQ</a>
          </div>
          <div className="footer-newsletter">
            <h4>Join the Inner Circle</h4>
            <p>Subscribe for exclusive early access and style updates.</p>
            <div className="newsletter-input">
              <input type="email" placeholder="Email Address" />
              <button>JOIN</button>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 Artisan Co Boutique. All rights reserved.</p>
          <p className="developed-by">
            Developed by <a href="https://rturox.com/" target="_blank" rel="noopener noreferrer">Rturox Tech 🚀</a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
