import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            {/* 백그라운드 화이트 (법인 정보 영역) */}
            <div className="footer-top">
                <div className="container">
                    <div className="entity-info hover-lift">
                        <img src="/assets/logo-garden.png" alt="문화예술의정원" className="footer-logo-img" />
                    </div>
                </div>
            </div>

            {/* 백그라운드 민트 (상세 정보 및 액션 버튼 영역) */}
            <div className="footer-bottom-main bg-mint-primary flex-center-vertical">
                <div className="container footer-grid">

                    {/* 좌측 정보 텍스트 */}
                    <div className="footer-info-col">
                        <h4 className="footer-company-name">정관로얄 주간보호센터 (무료 노인돌봄 상담센터)</h4>
                        <div className="footer-desc-lines">
                            <p>부산광역시 기장군 정관읍 구연3로 11, 서울프라자 6층</p>
                            <p>대표번호 : 051-728-4090 / 010-3969-4090</p>
                            <p>이메일 : royalcare2025@naver.com</p>
                        </div>
                        <p className="footer-copyright mt-4">ⓒ 2025 by Royal Day Respite Centre, JeongGwan. All rights reserved.</p>
                    </div>

                    {/* 우측 버튼 그룹 */}
                    <div className="footer-action-col">
                        <a href="tel:051-728-4090" className="btn btn-footer-action hover-lift">
                            고객센터 상담 문의하기
                        </a>
                        <a href="#contact" className="btn btn-footer-action hover-lift">
                            무료 방문상담 예약 신청하기
                        </a>
                    </div>

                </div>
            </div>
        </footer>
    );
};

export default Footer;
