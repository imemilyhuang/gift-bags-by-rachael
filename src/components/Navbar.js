import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { clearAllBodyScrollLocks, disableBodyScroll, enableBodyScroll } from "body-scroll-lock"
import useWindowDimensions from "../useWindowDimensions"
import '../styles/Navbar.css';
import "../styles/index.css";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [hasBackdropFilter, setHasBackdropFilter] = useState(false);
    const [hasBackgroundColor, setHasBackgroundColor] = useState(false);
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

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            const windowHeight = window.innerHeight;
            
            setHasBackdropFilter(scrollY > 100);
            // setHasBackgroundColor(scrollY > windowHeight);
        };
    
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const { height, width } = useWindowDimensions()

    if (width > 1100) {
        document.body.style.overflowY = "scroll"
    } else if (isOpen) {
        document.body.style.overflowY = "hidden"
    }

    return (
        <div className="barfornav">
            <div className={`navbar-container ${hasBackdropFilter ? 'blur' : ''} ${hasBackgroundColor ? 'colored' : ''}`}>
                <div className='link'>
                    <Link to="/">
                        <div className="navbar-logo">
                            <img src="/logo.png" alt="Logo" className="logo-img" />
                            <span className="website-name">GIFT BAGS BY RACHAEL</span>
                        </div>
                    </Link>
                </div>
                <div className={`menu-links link ${!hasBackgroundColor && 'white-text'}`}>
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
                isOpen && <div className='sideNavMenu link'>
                    <div className="xButton" onClick={()=>setIsOpen(false)}>
                        <h2>x</h2>
                    </div>
                    <div className='links link flexCol alignCenter justifyCenter'>
                        <Link onClick={()=>setIsOpen(false)} to="/brands"><h3>Brands</h3></Link>
                        <Link onClick={()=>setIsOpen(false)} to="/events"><h3>Events</h3></Link>
                        <Link onClick={()=>setIsOpen(false)} to="/gallery"><h3>Gallery</h3></Link>
                        <Link onClick={()=>setIsOpen(false)} to="/press"><h3>Press</h3></Link>
                        <Link onClick={()=>setIsOpen(false)} to="/about"><h3>About</h3></Link>
                    </div>
                </div>
            }
        </div>
    );
};

export default Navbar;
