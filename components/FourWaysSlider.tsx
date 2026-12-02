"use client"

import { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import { Autoplay } from 'swiper/modules';
import { ways_to_help_data } from '@/data/ways_to_help_data';
import HelpCard from './UI/HelpCard';



// Loop mode needs more slides than fit on screen, so the four cards are listed twice.
const slides = [...ways_to_help_data, ...ways_to_help_data];
const count = ways_to_help_data.length;

export default function FourWaysSlider() {
    const swiperRef = useRef<SwiperType | null>(null);
    const [active, setActive] = useState(0);

    const goTo = (index: number) => {
        const swiper = swiperRef.current;
        if (!swiper) return;
        const base = swiper.realIndex - (swiper.realIndex % count);
        swiper.slideToLoop(base + index);
    };

    return (
        <div className="w-full flex flex-col items-center gap-6">

            {/* The cards run to the right edge of the screen, so the next one peeks in */}
            <div className="self-start w-[calc(100%+24px)] md:w-[calc(100%+64px)]">
                <Swiper
                    onSwiper={(swiper) => { swiperRef.current = swiper }}
                    onSlideChange={(swiper) => setActive(swiper.realIndex % count)}
                    slidesPerView="auto"
                    spaceBetween={12}
                    breakpoints={{
                        768: { spaceBetween: 24 },
                        1024: { spaceBetween: 32 },
                    }}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true
                    }}
                    loop={true}
                    modules={[Autoplay]}
                    className="w-full"
                >
                    {slides.map((data, index) => (
                        <SwiperSlide key={index} className="w-[calc(100%-28px)]! md:w-80! lg:w-104! xl:w-[min(416px,calc((100%-128px)/3))]! h-auto!">
                            <HelpCard data={data} />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            <div className="flex items-center gap-1.5">
                {ways_to_help_data.map((data, index) => (
                    <button
                        key={index}
                        type="button"
                        aria-label={`Show "${data.heading}"`}
                        aria-current={active === index}
                        onClick={() => goTo(index)}
                        className={`h-2 rounded-full cursor-pointer transition-all duration-300
                            ${active === index ? "w-5 bg-primary" : "w-2 bg-black/20"}`}
                    />
                ))}
            </div>

        </div>
    )
}
