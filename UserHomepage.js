import React, { useState } from "react";
import "../styles/App.css";

export default function UserHomepage() {
  // Dropdown state
  const [showCategories, setShowCategories] = useState(false);

  // ❤️ Favorite state
  const [favorites, setFavorites] = useState({});

  // Subcategories
  const subCategories = [
    { icon: "📚", label: "Non-Fiction" },
    { icon: "👧", label: "Children's & Young Adult" },
    { icon: "💻", label: "Educational Software" },
    { icon: "📖", label: "Literature & Fiction" },
    { icon: "🎓", label: "Academic & Professional" },
    { icon: "🪔", label: "Indian Writing" },
  ];

  // Main sidebar items
  const mainItems = [
    { icon: "🏠", label: "Home" },
    { icon: "📂", label: "Categories", isDropdown: true },
    { icon: "ℹ️", label: "About Us" },
    { icon: "📞", label: "Contact" },
  ];

  // Books data
  const featuredBooks = [
    { src: "/images/image1.jpg", title: "The Al Chemist" },
    { src: "/images/image2.webp", title: "The Forty Rules Of Love" },
    { src: "/images/image3.webp", title: "Age Difference Novels" },
    { src: "/images/image4.jpg", title: "ایک محبت اور صحیح" },
    { src: "/images/image5.jpg", title: "پریزاد" },
    { src: "/images/image6.jpeg", title: "Charles Dickens" },
  ];

  const trendingBooks = [
    { src: "/images/trend1.webp", title: "To Die For" },
    { src: "/images/trend2.webp", title: "The Silent Patient" },
    { src: "/images/trend3.webp", title: "Malibu Rising" },
    { src: "/images/trend4.jpg", title: "Imagining The Failure Of Finance" },
    { src: "/images/trend5.jpg", title: "The Richest Man In The Babylord" },
    { src: "/images/trend6.jpeg", title: "She Said Three Said" },
  ];

  const newArrivalBooks = [
    { src: "/images/i1.jpg", title: "The Notebook" },
    { src: "/images/i2.avif", title: "Stay" },
    { src: "/images/i3.jpg", title: "Book Goes Here Title" },
    { src: "/images/i4.webp", title: "Love Of My Life" },
    { src: "/images/i5.jpg", title: "25 Arrange Marraige" },
    { src: "/images/i6.webp", title: "Love" },
    { src: "/images/i7.jpg", title: "Love Unscripted" },
  ];

  const saleBooks = [
    { src: "/images/im2.jpg", title: "A reacher" },
    { src: "/images/im3.webp", title: "A BoxCar children" },
    { src: "/images/im4.jpg", title: "Reacher Bad Luck And Trouble" },
    { src: "/images/im5.jpg", title: "Bad Lands" },
    { src: "/images/im6.jpg", title: "Natures children" },
    { src: "/images/im7.jpg", title: "Exit Strategy" },
    { src: "/images/im8.jpg", title: "The golden children" },
    { src: "/images/im9.jpg", title: "In Too deep" },
  ];

  // Reusable slider
  const renderBookSlider = (books, showBadge = false) => (
    <div className="book-slider horizontal-scroll">
      {books.map((book, index) => {
        const isFav = favorites[book.src] || false;
        return (
          <div key={index} className="book-item position-relative">
            {/* ❤️ Heart */}
            <i
              className={`fa-heart ${isFav ? "fa-solid fav-active" : "fa-regular"}`}
              onClick={() =>
                setFavorites((prev) => ({ ...prev, [book.src]: !prev[book.src] }))
              }
              style={{
                position: "absolute",
                top: "10px",
                right: "10px",
                fontSize: "22px",
                cursor: "pointer",
                color: isFav ? "red" : "#888",
                transition: "0.3s",
              }}
            ></i>

            <img src={book.src} alt={book.title} />
            {showBadge && <div className="book-badge">50% OFF</div>}
            <h5>{book.title}</h5>
            <button className="btn btn-outline-warning rounded-pill px-3">Buy Now</button>
          </div>
        );
      })}
    </div>
  );

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-left">
          <input type="text" placeholder="Search For Product" className="search-box" />
        </div>
        <div className="navbar-center">
          <h2 className="brand">Lit Verse</h2>
        </div>
        <div className="navbar-right">
          <select className="dropdown">
            <option>English</option>
          </select>
          <select className="dropdown">
            <option>USD</option>
          </select>
          <button className="cart-btn">🛒 My Cart (0)</button>
          <button className="account-btn">👤 Account</button>
        </div>
      </nav>

      <div className="user-homepage">
        {/* Sidebar */}
        <aside className="sidebar">
          {mainItems.map((item, index) => (
            <div
              key={index}
              className="sidebar-item-wrapper"
              style={{ position: item.isDropdown ? "relative" : "static" }}
            >
              <div
                className="sidebar-item"
                onClick={() => {
                  if (item.isDropdown) setShowCategories(!showCategories);
                }}
              >
                <span className="sidebar-icon">{item.icon}</span>
                <span className="sidebar-text">{item.label}</span>
                {item.isDropdown && <span className="arrow">{showCategories ? "▲" : "▼"}</span>}
              </div>

              {item.isDropdown && showCategories && (
                <div className="categories-dropdown">
                  {subCategories.map((sub, i) => (
                    <div key={i} className="category-item">
                      <span className="sidebar-icon">{sub.icon}</span>
                      <span className="sidebar-text">{sub.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </aside>

        {/* Hero */}
        <section className="hero">
          <img src="/images/banner.png" alt="Hero background" className="hero-img" />
        </section>
      </div>

      {/* Featured */}
      <section className="featured-section py-5 bg-cream">
        <div className="container">
          <h2 className="fw-bold text-center mb-5">Featured Books</h2>
          {renderBookSlider(featuredBooks)}
        </div>
      </section>

      {/* Trending */}
      <section className="trending-section py-5 bg-cream">
        <div className="container">
          <h2 className="fw-bold text-center mb-5">Trending Books</h2>
          {renderBookSlider(trendingBooks)}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="new-arrival-section py-5 bg-cream">
        <div className="container">
          <h2 className="fw-bold text-center mb-5">New Arrivals</h2>
          {renderBookSlider(newArrivalBooks)}
        </div>
      </section>

      {/* Sale */}
      <section className="sale-section py-5 bg-cream">
        <div className="container">
          <h2 className="fw-bold text-center mb-5">Sale</h2>
          {renderBookSlider(saleBooks, true)}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-about">
            <h3 className="footer-logo">Lit Verse</h3>
            <p>
              Your trusted online bookstore, offering a wide range of books from classic literature
              to modern educational materials.
            </p>
          </div>

          <div className="footer-contact">
            <h4>Contact Us</h4>
            <p>📍 123 Book Street, Lahore, Pakistan</p>
            <p>✉️ info@litverse.com</p>
            <p>📞 +92 300 1234567</p>
          </div>

          <div className="footer-links">
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/">Categories</a></li>
              <li><a href="/">About Us</a></li>
              <li><a href="/">Contact</a></li>
            </ul>
          </div>

          <div className="footer-social">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <a href="/" target="_blank" rel="noopener noreferrer">🌐 Website</a>
              <a href="/" target="_blank" rel="noopener noreferrer">📘 Facebook</a>
              <a href="/" target="_blank" rel="noopener noreferrer">🐦 Twitter</a>
              <a href="/" target="_blank" rel="noopener noreferrer">📸 Instagram</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 Lit Verse. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
