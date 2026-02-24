import React from 'react';
import { Mail } from 'lucide-react';
import './PartnerConsultingSection.css';

const PartnerConsultingSection = () => {
    return (
        <section className="partner-consulting-wrap fade-in">
            {/* 상단 제휴기관 로고 영역 */}
            <div className="container partner-header">
                <h4 className="partner-label">제휴기관</h4>
                <img src="/assets/logo-garden.png" alt="문화예술의정원" className="partner-logo-img" />
            </div>

            {/* 민트색 구분 바 */}
            <div className="partner-divider-bar"></div>

            {/* 무료 컨설팅 영역 */}
            <div className="container consulting-body">
                <h3 className="consulting-title">
                    돌봄이 필요한 노인/어르신을 모시고 계신 분들에게<br />
                    무료 컨설팅을 제공해 드립니다.
                </h3>

                <div className="consulting-grid">
                    {/* 좌측 박스 */}
                    <div className="consulting-quote-card hover-lift">
                        <p className="quote-text">
                            "지금 바로 전화주세요!<br /><br />
                            여러분들에게 지금 필요한 것은,<br /><br />
                            누군가에게 털어놓고<br /><br />
                            함께 고민할 수 있는 용기입니다."
                        </p>
                    </div>

                    {/* 우측 콘텐츠 */}
                    <div className="consulting-content-col">
                        <ul className="consulting-list">
                            <li>- 어르신 돌봄으로 시간적, 마음의 여유가 없어서 황폐하신 분</li>
                            <li>- 어르신 돌봄으로 인해 몸이 늘 피로하신 분</li>
                            <li>- 어르신 돌봄에 대하여 경제적 부담을 느끼시는 분</li>
                            <li>- 어르신 돌봄으로 인해 가족간의 갈등을 겪고 계신분</li>
                            <li>- 오직 내가 어르신을 돌보는 것만이 최선이라 생각하시는 분</li>
                        </ul>

                        <div className="consulting-actions">
                            <a href="tel:010-3969-4090" className="btn-consulting btn-consulting-primary hover-lift">
                                <span className="btn-consulting-title">무료노인돌봄 상담센터 운영(클릭시 바로 전화연결)</span>
                                <span className="btn-consulting-number">010-3969-4090</span>
                            </a>
                            <a href="mailto:royalcare2025@naver.com" className="btn-consulting btn-consulting-secondary hover-lift">
                                <Mail size={20} />
                                <span>이메일</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PartnerConsultingSection;
