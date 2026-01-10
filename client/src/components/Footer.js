import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section about">
          <h3>Blog App</h3>
          <p>
            Your destination for amazing blog posts and stories. Share your
            thoughts and connect with readers worldwide.
          </p>
          <div className="contact">
            <span>
              <i className="fas fa-phone"></i> +1 234 567 8900
            </span>
            <span>
              <i className="fas fa-envelope"></i> info@blogapp.com
            </span>
          </div>
        </div>

        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/blogs">All Blogs</a>
            </li>
            <li>
              <a href="/my-blogs">My Blogs</a>
            </li>
            <li>
              <a href="/create">Create Blog</a>
            </li>
            <li>
              <a href="/about">About Us</a>
            </li>
            <li>
              <a href="/contact">Contact</a>
            </li>
          </ul>
        </div>

        <div className="footer-section map">
          <h3>Our Location</h3>
          <div className="map-container">
            <iframe
              width="100%"
              height="150"
              style={{ border: 0, borderRadius: "8px" }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              // පහත URL එකේ YOUR_API_KEY වෙනුවට ඔයාගේ Google Cloud API Key එක දාන්න
              src="https://www.google.com/maps/embed/v1/place?key=AIzaSyDhjVaP0mECTZ5i6QC2_J4dSOrNRe0X1Pk&q=Colombo+Sri+Lanka"
              title="Our Location"
            ></iframe>
          </div>
        </div>
      </div>{" "}
      AIzaSyDhjVaP0mECTZ5i6QC2_J4dSOrNRe0X1Pk
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Blog App. All rights reserved.</p>
        <div className="social-links">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-facebook"></i>
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-twitter"></i>
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-instagram"></i>
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-linkedin"></i>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
