import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
    return (
        <section className="hero-section" id="hero">
            {/* Background Image from Framer CDN */}
            <div
                className="hero-bg"
                style={{ backgroundImage: `url('https://framerusercontent.com/images/Apxf7YwNrIB4upn88voJTlDAPfg.jpg')` }}
            ></div>

            <div className="container hero-content">
                <div className="hero-info-box fade-in delay-200">
                    <h1 className="hero-title">
                        "우리동네 어르신들의 따뜻한 놀이터가 되고자,<br />
                        우리는 언제나 최선의 노력을 기울인다"
                    </h1>
                    <p className="hero-subtitle">(정관로얄주간보호센터 운영이념)</p>

                    <div className="hero-description">
                        <p>귀댁의 어르신에게 지금 이순간 진정 필요한 것은<br />돌봄이 아닌 잊어버린 <strong>'삶의 즐거움'</strong>이며,</p>
                        <p>가족여러분에게 지금 이순간 필요한 것은 바로 <strong>'휴식'</strong>입니다.</p>
                    </div>

                    <div className="hero-actions">
                        <a href="#" className="btn hero-btn">카톡상담</a>
                        <a href="tel:051-728-4090" className="btn hero-btn">전화상담</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
