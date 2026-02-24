import React from 'react';
import './ConsultingSection.css';

const ConsultingSection = () => {
    return (
        <section className="section bg-white pb-0" id="consulting">
            <div className="container consulting-image-container fade-in delay-100">
                <img
                    src="/assets/consulting-banner.png"
                    alt="무료노인돌봄 상담센터 컨설팅 안내"
                    className="consulting-banner-img hover-lift"
                />
            </div>
        </section>
    );
};

export default ConsultingSection;
