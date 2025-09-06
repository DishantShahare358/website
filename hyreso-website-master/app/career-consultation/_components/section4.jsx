import React from 'react';
// import { Autoplay } from "swiper/modules";
// import { Swiper, SwiperSlide } from "swiper/react";




const Section4 = () => {

    // const sliderData = [
    //     {
    //         id: crypto.randomUUID(),
    //         img: Brand1Img,
    //     },
    //     {
    //         id: crypto.randomUUID(),
    //         img: Brand2Img,
    //     },
    //     {
    //         id: crypto.randomUUID(),
    //         img: Brand3Img,
    //     },
    //     {
    //         id: crypto.randomUUID(),
    //         img: Brand4Img,
    //     },
    //     {
    //         id: crypto.randomUUID(),
    //         img: Brand5Img,
    //     },
    //     {
    //         id: crypto.randomUUID(),
    //         img: Brand6Img,
    //     },
    //     {
    //         id: crypto.randomUUID(),
    //         img: Brand7Img,
    //     },
    //     {
    //         id: crypto.randomUUID(),
    //         img: Brand1Img,
    //     },
    //     {
    //         id: crypto.randomUUID(),
    //         img: Brand2Img,
    //     },
    //     {
    //         id: crypto.randomUUID(),
    //         img: Brand3Img,
    //     },
    //     {
    //         id: crypto.randomUUID(),
    //         img: Brand4Img,
    //     },
    //     {
    //         id: crypto.randomUUID(),
    //         img: Brand5Img,
    //     },
    //     {
    //         id: crypto.randomUUID(),
    //         img: Brand6Img,
    //     },
    //     {
    //         id: crypto.randomUUID(),
    //         img: Brand7Img,
    //     },
    // ];

    // const swiperSettings = {
    //     centeredSlides: true,
    //     speed: 6000,
    //     autoplay: {
    //         delay: 1,
    //     },
    //     loop: true,
    //     allowTouchMove: false,
    //     modules: [Autoplay],
    //     slidesPerView: 2,
    //     breakpoints: {
    //         768: {
    //             slidesPerView: 3,
    //         },
    //         992: {
    //             slidesPerView: 4,
    //         },
    //         1200: {
    //             slidesPerView: 5,
    //         },
    //         1400: {
    //             slidesPerView: 6,
    //         },
    //     },
    // };

    return (
        <div className="py-10 mt-20 bg-gradient-to-r from-[#c9ffe7] to-[#c9f8ff]">
            <h1 className="text-3xl text-center font-semibold">Success Stories</h1>
            {/* <div className="swiper aximo-auto-slider">
                {
                    <Swiper {...swiperSettings}>
                        {sliderData.map((item) => (
                            <SwiperSlide key={item.id}>
                                <div className="aximo-brandlogo-item">
                                    <Image src={item.img} alt="brand logo" sizes="100vw" />
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                }
            </div> */}
        </div>
    );
}

export default Section4;