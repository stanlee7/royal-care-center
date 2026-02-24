import React from 'react';
import './TargetUserSection.css';

const TargetUserSection = () => {
    return (
        <section className="section bg-light-green relative overflow-hidden" id="user">
            {/* Background Watermark Image */}
            <img src="https://framerusercontent.com/images/0DkYFNLgTf294qNk13BV4IynMH8.png" alt="" className="watermark watermark-left-target" />

            <div className="container target-container">

                <div className="target-text-col fade-in delay-100">
                    <h2 className="section-title-left text-white">이용대상</h2>
                    <div className="title-divider"></div>

                    <ul className="target-list">
                        <li>
                            <p>-몸이 아프고 불편하여 혼자서 일상생활이 어려운 어르신</p>
                        </li>
                        <li>
                            <p>-노인성 질환을 앓고 계신 어르신 (파킨슨, 중풍 등)</p>
                        </li>
                        <li>
                            <p>-치매를 앓고 계신 어르신</p>
                        </li>
                        <li>
                            <p>-그 외의 이유로 돌봄이 필요한 어르신</p>
                        </li>
                    </ul>
                </div>

                <div className="target-image-col fade-in delay-300">
                    <div className="target-image-frame hover-lift">
                        {/* 세로로 긴 간호사와 노인 이미지 */}
                        <img
                            src="https://framerusercontent.com/images/XCMh9bOee5g5onfLoeYeuR51ZAk.jpg"
                            alt="요양보호사와 어르신"
                            className="target-img"
                        />
                    </div>
                </div>

            </div>
        </section>
    );
};

export default TargetUserSection;
