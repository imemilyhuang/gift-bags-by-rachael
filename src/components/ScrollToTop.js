import React, { useState, useEffect } from 'react';
import { HiChevronUp } from 'react-icons/hi';
import '../styles/ScrollToTop.css';

const ScrollToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    // Show button when page is scrolled down
    const toggleVisibility = () => {
        if (window.pageYOffset > 300) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    // Set up scroll event listener
    useEffect(() => {
        window.addEventListener('scroll', toggleVisibility);
        return () => {
            window.removeEventListener('scroll', toggleVisibility);
        };
    }, []);

    // Scroll to top smoothly
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <div className="scroll-to-top">
            {isVisible && (
                <button
                    className="scroll-button"
                    onClick={scrollToTop}
                    aria-label="Scroll to top"
                >
                    <HiChevronUp size={24} />
                </button>
            )}
        </div>
    );
};

export default ScrollToTop; 