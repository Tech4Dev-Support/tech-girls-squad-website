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
        <section className="w-full bg-background h-dvh relative "  >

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


            <div className="bg-[#00000080] h-full w-full absolute inset-0 z-10  flex flex-col items-start justify-center px-4 md:px-16   " >


                <div className="w-full max-w-211 flex flex-col items-start gap-5 md:gap-8" >

                    <h1
                        id="hero-heading"
                        className="font-fredoka text-4xl md:text-7xl text-background font-bold leading-10 md:leading-20 " >What if the next great African Innovator is a
                        {" "} <span className="bg-primary rounded-[14px] py-0.5 px-1.5 " > girl </span>{" "}
                        {" "}  who just needs the right story? </h1>

                    <p className=" max-w-174.5 font-manrope text-background text-lg font-medium " >Tech Girls Squad uses engaging stories to inspire girls to see themselves as future leaders in STEM.</p>


                    <div className=" w-full md:w-full mx-auto md:mx-0 flex flex-col md:flex-row md:items-center gap-4 " >
                        <CustomButton
                            className="text-lg! w-full md:max-w-61.25 "
                            onClick={() => openModal("get-copy")}
                            variant="primary">
                            Get Volume 1
                        </CustomButton>

                        <CustomButton
                            href="#impact"
                            className="text-lg! hidden! md:inline-flex!"
                            variant="outline">
                            Explore the impact
                            <ArrowRight size={18} strokeWidth={2} />
                        </CustomButton>
                    </div>

                </div>


            </div>

        </section >
    )
}
