import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { clearAllBodyScrollLocks, disableBodyScroll, enableBodyScroll } from "body-scroll-lock"
import useWindowDimensions from "../useWindowDimensions"
import '../styles/Navbar.scss';
import "../styles/index.scss";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const targetElement = document.querySelector("#root");

    useEffect(() => {
        if(isOpen) {
            disableBodyScroll(targetElement)
        } else {
            enableBodyScroll(targetElement)
        }

        return () => {
            clearAllBodyScrollLocks()
        }
    }, [isOpen])

    const { height, width } = useWindowDimensions()

    if (width > 1100) {
        document.body.style.overflowY = "scroll"
    } else if (isOpen) {
        document.body.style.overflowY = "hidden"
    }

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className='link'>
                    <Link to="/">
                        <div className="navbar-logo">
                            <img src="/logo.png" alt="Logo" className="logo-img" />
                            <span className="website-name">GIFT BAGS BY RACHAEL</span>
                        </div>
                    </Link>
                </div>
                <div className="menu-links link">
                    <Link to="/brands">Brands</Link>
                    <Link to="/events">Events</Link>
                    <Link to="/gallery">Gallery</Link>
                    <Link to="/press">Press</Link>
                    <Link to="/about">About</Link>
                </div>
                <div className="hamburger" onClick={()=>setIsOpen(true)}>
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </div>
            </div>
            {
                isOpen && <div className='sideNavMenu'>
                    <div className="link sidePage">
                        <div className="xButton" onClick={()=>setIsOpen(false)}>
                            x
                        </div>
                        <Link to="/brands">Brands</Link>
                        <Link to="/events">Events</Link>
                        <Link to="/gallery">Gallery</Link>
                        <Link to="/press">Press</Link>
                        <Link to="/about">About</Link>
                    </div>
                </div>
            }
        </nav>
    );
};

export default Navbar;
