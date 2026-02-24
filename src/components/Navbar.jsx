import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: '센터소개', href: '#center' },
        { name: '이용대상', href: '#user' },
        { name: '서비스항목', href: '#services' },
        { name: '이용안내', href: '#infor' },
        { name: 'CONTACT', href: '#contact' }
    ];

    return (
        <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
            <div className="container navbar-container">
                <a href="#" className="navbar-logo hover-lift">
                    <img src="https://framerusercontent.com/images/EBmxKQcC4FSstqc2NHPUZiKlc.png" alt="정관로얄 주간보호센터 로고 (텍스트 포함)" className="main-logo-img" />
                    <div className="logo-text-wrapper">
                        <span className="logo-text-line1">정관로얄</span>
                        <span className="logo-text-line2">주간보호센터(방문요양)</span>
                        <span className="logo-text-line3">Royal Day Respite Centre</span>
                    </div>
                </a>

                {/* Desktop Menu */}
                <nav className="navbar-menu">
                    <ul className="navbar-links">
                        {navLinks.map((link, index) => (
                            <li key={index}>
                                <a href={link.href} className="nav-link">
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <a href="#contact" className="btn nav-cta delay-200">
                        무료노인돌봄 상담센터
                    </a>
                </nav>

                {/* Mobile Hamburger */}
                <button
                    className="mobile-menu-btn"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    <span className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}></span>
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`}>
                <ul className="mobile-links">
                    {navLinks.map((link, index) => (
                        <li key={index} onClick={() => setMobileMenuOpen(false)}>
                            <a href={link.href}>{link.name}</a>
                        </li>
                    ))}
                    <li onClick={() => setMobileMenuOpen(false)}>
                        <a href="#contact" className="btn nav-cta" style={{ marginTop: '20px' }}>무료상담 예약</a>
                    </li>
                </ul>
            </div>
        </header>
    );
};

export default Navbar;
