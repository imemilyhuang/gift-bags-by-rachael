import React from "react";
import { Link } from 'react-router-dom';
import { FaLinkedin, FaInstagram, FaTiktok } from "react-icons/fa";
import "../styles/Footer.scss";
import "../styles/index.scss";
import { MdEmail } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-logo">
        <img src="/logo.png" alt="Website Logo" className="logo-img" />
        <span className="website-name">GIFT BAGS BY RACHAEL</span>
      </div>
      <div className="footer-links link">
        <Link to="/brands">Brands</Link>
        <Link to="/events">Events</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/press">Press</Link>
        <Link to="/about">About</Link>
      </div>
      <div className="footer-socials">
        <Link to="https://www.linkedin.com/in/rachaelhonowitz/" target="_blank" rel="noopener noreferrer">
          <FaLinkedin className="social-icon" />
        </Link>
        <Link to="https://www.instagram.com/giftbagsbyrachael/" target="_blank" rel="noopener noreferrer">
          <FaInstagram className="social-icon" />
        </Link>
        <Link to="https://www.tiktok.com/@giftbagsbyrachael?lang=en" target="_blank" rel="noopener noreferrer">
          <FaTiktok className="social-icon" />
        </Link>
        <Link to="mailto:info@giftbagsbyRachael.com" target="_blank" rel="noopener noreferrer">
          <MdEmail className="social-icon" />
        </Link>
      </div>
    </footer>
  );
};

export default Footer;