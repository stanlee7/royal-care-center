import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import './PhotoSlider.css';

const PhotoSlider = () => {
    const images = [
        "https://framerusercontent.com/images/e316W8CmSxrd7NDFmK1FUyh2c.jpg",
        "https://framerusercontent.com/images/5SVj2g88ZhefAuaKVJx0G3fdU.jpg",
        "https://framerusercontent.com/images/9Ssr0YdApJ2KayKCCwz8uhcc.jpg",
        "https://framerusercontent.com/images/rdCRU6tmA0eTbzWnswrbiYTgpc.jpg"
    ];

    return (
        <div className="photo-slider-container">
            <Swiper
                modules={[Autoplay, EffectFade, Pagination]}
                effect="fade"
                spaceBetween={0}
                slidesPerView={1}
                autoplay={{
                    delay: 3500,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                    dynamicBullets: true,
                }}
                loop={true}
                className="hero-swiper"
            >
                {images.map((imgUrl, index) => (
                    <SwiperSlide key={index}>
                        <div
                            className="slider-image-bg"
                            style={{ backgroundImage: `url(${imgUrl})` }}
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default PhotoSlider;
