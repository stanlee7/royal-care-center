import React from 'react';
import './ContactSection.css';

const ContactSection = () => {
    return (
        <section className="section bg-gray-section pb-0" id="contact">
            <div className="container contact-container">

                <h2 className="section-title-left mb-4 text-dark align-self-start">오시는길</h2>

                {/* 약도 이미지 렌더링 영역 */}
                <div className="map-placeholder fade-in delay-100 hover-lift">
                    <img
                        src="https://framerusercontent.com/images/SRVBAU7imZPPWaFdpWADOa5Igc.jpg"
                        alt="정관로얄주간보호센터 오시는길 약도"
                        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                    />
                </div>

                {/* 연락처 정보 박스 */}
                <div className="contact-info-card fade-in delay-200">
                    <ul className="info-modern-list">
                        <li>
                            <span className="info-icon">📞</span>
                            <p>전화번호 : 051-728-4090 / 010-3969-4090</p>
                        </li>
                        <li>
                            <span className="info-icon">🏠</span>
                            <p>주소 : 기장군 정관읍 구연3로 11, 서울프라자 6층</p>
                        </li>
                        <li>
                            <span className="info-icon">✉️</span>
                            <p>이메일 : royalcare2025@naver.com</p>
                        </li>
                    </ul>
                </div>
            </div>

            {/* SNS 링크 바 (민트색) */}
            <div className="sns-bar">
                <div className="container sns-container">
                    <span className="sns-label">링크</span>
                    <div className="sns-links">
                        <a href="tel:010-3969-4090" className="sns-link link-kakao">
                            <span className="sns-icon-circle bg-yellow">💬</span>
                            <span className="sns-text">카카오톡</span>
                        </a>
                        <a href="https://blog.naver.com/royalcare2025" target="_blank" rel="noopener noreferrer" className="sns-link link-blog">
                            <span className="sns-icon-circle bg-green">N</span>
                            <span className="sns-text">네이버블로그</span>
                        </a>
                        <a href="https://www.instagram.com/royalcare_2025?igsh=NjVyemk4ZmlwZGhy" target="_blank" rel="noopener noreferrer" className="sns-link link-insta">
                            <span className="sns-icon-circle bg-pink">📷</span>
                            <span className="sns-text">인스타그램</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
