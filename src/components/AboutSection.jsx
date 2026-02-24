import React from 'react';
import PhotoSlider from './PhotoSlider';
import './AboutSection.css';

const AboutSection = () => {
    return (
        <section className="section bg-dark-green relative overflow-hidden" id="center">
            {/* Background Watermark Image */}
            <img src="https://framerusercontent.com/images/0DkYFNLgTf294qNk13BV4IynMH8.png" alt="" className="watermark watermark-left" />

            <div className="container about-container">
                <div className="about-text-col fade-in delay-100">
                    <h2 className="section-title-left text-white">센터소개</h2>
                    <div className="title-divider"></div>

                    <ul className="about-list">
                        <li>
                            <span className="bullet-point">-</span>
                            <p>복지의 본고장인 호주식 노인복지시스템을 기본모델로 하여,<br />&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;개인별 맞춤식 케어서비스를 제공합니다.<br />&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(호주간호면허를 보유한 노인복지 컨설턴트가 함께 합니다.)</p>
                        </li>
                        <li>
                            <span className="bullet-point">-</span>
                            <p>간호조무사가 아닌, 정식 간호사가 체계적인 재활물리치료<br />프로그램을 제공합니다.</p>
                        </li>
                        <li>
                            <span className="bullet-point">-</span>
                            <p>노인예술치료 전문비영리단체(문화예술의 정원)가 센터<br />내에 상주하며, 어르신들께 고품격 예술치료프로그램을 제공합니다.</p>
                        </li>
                        <li>
                            <span className="bullet-point">-</span>
                            <p>어르신들에게 쉼과 재미를 줄 수 있는 다양한 시설들<br />&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(오침휴게실, 어르신 도서관, 족욕시설 등)을 갖추고 있습니다.</p>
                        </li>
                    </ul>

                    <div className="about-description mt-5">
                        <p className="mb-2 text-white font-medium">정관로얄주간보호센터는 단순한 노인돌봄 시설이 아닙니다.</p>
                        <p className="text-white opacity-90">저희는 보호자가족들과 지역사회가 함께 만들어가는 어르신들의 따뜻한 놀이터입니다</p>
                    </div>
                </div>

                <div className="about-image-col fade-in delay-300">
                    <div className="about-image-frame hover-lift">
                        <PhotoSlider />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
