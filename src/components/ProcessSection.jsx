import React from 'react';
import './ProcessSection.css';

const ProcessSection = () => {
    const steps = [
        { title: "전화 혹은 방문상담", icon: "📞" },
        { title: "어르신 무료체험", icon: "🙋‍♂️" },
        { title: "구비서류 제출", icon: "📄" },
        { title: "계약서 작성", icon: "🤝" },
        { title: "어르신 등원 시작", icon: "🏠" }
    ];

    return (
        <section className="section bg-teal-dark" id="infor">
            <div className="container">
                <h2 className="section-title-left text-white mb-0">이용안내</h2>

                {/* 첫 번째 흰색 박스 */}
                <div className="process-box top-box fade-in delay-100">
                    <h4 className="box-highlight">* 센터이용을 위해서는 '노인장기요양등급' 이 필요합니다 *</h4>
                    <p className="box-text">
                        저희가 서류작성부터 등급받기까지 모든 업무를 대행해 드립니다.<br />
                        고객분들께서 해야할 일은 그냥 <strong>전화만 주시면 됩니다!</strong>
                    </p>
                </div>

                {/* 원형 프로세스 플로우 */}
                <div className="process-flow-container fade-in delay-200">
                    {steps.map((step, index) => (
                        <React.Fragment key={index}>
                            <div className="process-step-item">
                                <div className="step-circle hover-lift">
                                    <span className="step-icon">{step.icon}</span>
                                </div>
                                <p className="step-label">{step.title}</p>
                            </div>
                            {/* 화살표 요소 (마지막 제외) */}
                            {index < steps.length - 1 && (
                                <div className="step-arrow">
                                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            )}
                        </React.Fragment>
                    ))}
                </div>

                {/* 아래쪽 정보 박스 2개 */}
                <div className="info-boxes-wrapper fade-in delay-300">
                    <div className="process-box info-box">
                        <h5 className="info-title">이용시간</h5>
                        <ul className="info-list mb-4">
                            <li>*월요일부터 토요일까지 (공휴일도 영업, 단 일요일, 명절 당일만 휴무)</li>
                            <li>*아침 8시 부터 오후 6시 까지 (협의 후 조정가능)</li>
                        </ul>

                        <h5 className="info-title">이동서비스</h5>
                        <p className="info-text">
                            센터에서 운영하는 차량으로 귀댁의 어르신을 저희가 안전하게 모십니다.
                        </p>
                    </div>

                    <div className="process-box info-box">
                        <h5 className="info-title">비용</h5>
                        <ul className="info-list mb-4">
                            <li>-입소이용요금 100%~85% 국가부담 (본인부담 0~15%)</li>
                            <li>-경감대상자 (본인부담 6% 혹은 9%)</li>
                            <li>-기초생활수급자 전액무료</li>
                        </ul>

                        <h5 className="info-title">무료체험</h5>
                        <ul className="info-list">
                            <li>귀댁의 어르신을 센터로 모시고 와서 직접 체험토록 하신 후, 입소이용을 결정을 하셔도 좋습니다.</li>
                            <li>(상담 혹은 무료체험시에도 저희가 센터차량을 이용하여 직접 귀댁에 방문하여 어르신을 모십니다)</li>
                            <li>(무료체험시, 센터에서 식사와 간식도 제공됩니다.)</li>
                        </ul>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default ProcessSection;
