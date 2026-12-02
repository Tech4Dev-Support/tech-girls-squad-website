"use client";

import Image from "next/image";
import CustomButton from "./UI/CustomButton";
import { ArrowRight } from "lucide-react";
import { useModal } from "./ModalContext";
import { useEffect, useRef, useState } from "react";

export default function Hero() {
    const { openModal } = useModal();
    const [videoReady, setVideoReady] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);



    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        // Visitors who ask their device for less motion keep the still image
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            video.pause();
            return;
        }
        video.muted = true;
        video.play().catch(() => {});
        if (video.readyState >= 3) setVideoReady(true);
    }, []);


    return (
        <section className="w-full bg-background relative"  >

            {/* 1. Static poster: small, loads fast, shown immediately */}
            <Image
                fill
                alt=""
                aria-hidden="true"
                priority
                sizes="100vw"
                src="/landing_page_assets/first_frame.webp"
                className="absolute inset-0 z-0 object-cover object-center"
            />

            {/* 2. Video: sits on top, invisible until it can play, then fades in */}
            <video
                ref={videoRef}
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
                onPlaying={() => setVideoReady(true)}
                className={`absolute inset-0 z-0 h-full w-full object-cover object-center transition-opacity duration-700 ${videoReady ? "opacity-100" : "opacity-0"
                    }`}
            >
                <source src="/landing_page_assets/hero.webm" type="video/webm" />
                <source src="/landing_page_assets/hero.mp4" type="video/mp4" />
            </video>


            {/* 3. Extra shading: a light veil on phones, a left-to-right fade on larger screens */}
            <div
                aria-hidden="true"
                className="absolute inset-0 z-10 bg-black/20 md:bg-transparent md:bg-[linear-gradient(to_right,rgba(0,0,0,0.45),rgba(0,0,0,0.2)_55%,rgba(0,0,0,0))]"
            />

            <div aria-hidden="true" className="bg-[#00000080] absolute inset-0 z-10" />

            {/* Content. On larger screens the hero is exactly one screen tall: the
                top padding keeps the heading below the menu bar, and the heading
                shrinks on shorter screens so the buttons keep space beneath them. */}
            <div className="relative z-20 w-full min-h-dvh md:h-dvh md:min-h-130 flex flex-col items-start justify-center px-6 md:px-16 pt-20 pb-20 md:pt-22.5 md:pb-[clamp(32px,calc(100dvh_-_693px),67px)]" >


                <div className="w-full max-w-211 flex flex-col items-start gap-6 md:gap-8" >

                    <div className="flex flex-col items-start gap-6" >
                        <h1
                            id="hero-heading"
                            className="font-fredoka text-4xl md:text-[length:clamp(40px,9.5dvh,72px)] text-background font-bold leading-[normal] md:leading-[1.111] " >What if the next great African Innovator is a{" "}
                            <span className="inline-block bg-primary rounded-lg md:rounded-[0.194em] h-10.5 leading-10.5 px-1.5 -mx-1.5 md:h-[1.083em] md:leading-[1.083em] md:px-[0.111em] md:-mx-[0.111em]" >girl</span>{" "}
                            who just needs the right story?</h1>

                        <p className=" max-w-174.5 font-manrope text-background text-lg font-medium tracking-[0.36px] " >Tech Girls Squad uses engaging stories to inspire girls to see themselves as future leaders in STEM.</p>
                    </div>


                    <div className=" w-full md:w-full mx-auto md:mx-0 flex flex-col md:flex-row md:items-center gap-4 " >
                        <CustomButton
                            className="text-lg! w-full md:max-w-61.25 "
                            onClick={() => openModal("get-copy")}
                            variant="primary">
                            Get Volume 1
                        </CustomButton>

                        <CustomButton
                            href="#impact"
                            className="text-lg! hidden! md:inline-flex! md:w-61.25"
                            variant="outline">
                            Explore the impact
                            <ArrowRight size={20} strokeWidth={2} />
                        </CustomButton>
                    </div>

                </div>


            </div>

        </section >
    )
}
