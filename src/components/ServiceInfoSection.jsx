import React from 'react';
import './ServiceInfoSection.css';

import {
    Stethoscope,
    Accessibility,
    Brain,
    Palette,
    Heart,
    Utensils,
    Droplet,
    BriefcaseMedical
} from 'lucide-react';

const ServiceInfoSection = () => {
    const services = [
        { icon: <Stethoscope size={40} strokeWidth={1.5} />, name: "건강관리" },
        { icon: <Accessibility size={40} strokeWidth={1.5} />, name: "재활/물리치료" },
        { icon: <Brain size={40} strokeWidth={1.5} />, name: "인지교육\n(치매예방)" },
        { icon: <Palette size={40} strokeWidth={1.5} />, name: "예술치료" },
        { icon: <Heart size={40} strokeWidth={1.5} />, name: "놀이/여가" },
        { icon: <Utensils size={40} strokeWidth={1.5} />, name: "식사/간식" },
        { icon: <Droplet size={40} strokeWidth={1.5} />, name: "목욕" },
        { icon: <BriefcaseMedical size={40} strokeWidth={1.5} />, name: "방문돌봄" }
    ];

    return (
        <section className="section bg-mint-primary" id="services">
            <div className="container">

                <div className="service-header fade-in delay-100">
                    <h2 className="section-title-left text-white mb-0">서비스 항목</h2>
                </div>

                <div className="service-card-white fade-in delay-200">
                    <div className="service-icon-grid">
                        {services.map((svc, index) => (
                            <div className="service-icon-item" key={index}>
                                <div className="icon-circle hover-lift">
                                    {svc.icon}
                                </div>
                                <p className="icon-label">
                                    {svc.name.split('\n').map((line, i) => (
                                        <React.Fragment key={i}>
                                            {line}
                                            {i !== svc.name.split('\n').length - 1 && <br />}
                                        </React.Fragment>
                                    ))}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default ServiceInfoSection;
