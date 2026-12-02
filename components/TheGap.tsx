"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function TheGap() {
    const sectionRef = useRef<HTMLElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const timeline = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                    once: true,
                },
            });

            timeline
                .fromTo(
                    textRef.current,
                    {
                        opacity: 0,
                        y: 50,
                    },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        ease: "power3.out",
                    }
                )
                .fromTo(
                    imageRef.current,
                    {
                        opacity: 0,
                        y: 60,
                        scale: 0.95,
                    },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 1,
                        ease: "power3.out",
                    },
                    "-=0.7"
                );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="about"
            ref={sectionRef}
            className="scroll-mt-20 w-full bg-section pt-10 pb-4 md:pt-20 md:pb-10 px-6 md:px-16 overflow-hidden"
        >
            <div className="w-full max-w-325 mx-auto flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-12 xl:gap-20">

                {/* Image */}
                <div
                    ref={imageRef}
                    className="flex justify-center items-center w-full lg:w-2/5 lg:max-w-120 shrink-0 pb-4 lg:pb-0"
                >
                    <div className="relative w-75 md:w-100 lg:w-full lg:h-120 ">
                        <Image
                            src="/landing_page_assets/girlsgroup.webp"
                            alt="Tech Girls Squad characters standing together"
                            width={960}
                            height={994}
                            sizes="(min-width: 1024px) 480px, (min-width: 768px) 400px, 300px"
                            className="w-full h-auto object-contain transition-transform duration-500 ease-out hover:scale-[1.03] hover:-translate-y-1.5 cursor-pointer"
                            priority
                        />
                    </div>
                </div>





                {/* Text */}
                <div
                    ref={textRef}
                    className="flex flex-col items-start w-full lg:flex-1 lg:max-w-150 "
                >
                    <span className="font-manrope text-primary font-semibold text-base md:text-lg tracking-[0.02em] leading-[1.5] md:leading-[normal] mb-2">
                        The Gap
                    </span>

                    <h2 className="font-fredoka text-2xl md:text-4xl font-bold text-dark leading-[normal] md:max-w-118.5 mb-6">
                        Every girl deserves the chance to see herself in STEM.
                    </h2>

                    <div className="space-y-6 font-manrope text-foreground text-base md:text-lg tracking-[0.02em] leading-[1.5] md:leading-[normal]">
                        <p>
                            The stories girls encounter while growing up influence how they see themselves
                            and what they believe is possible. For many girls, technology can feel distant or
                            unfamiliar, because they rarely see characters, role models, or experiences that
                            reflect them.
                        </p>

                        <p>
                            Tech Girls Squad helps bridge that gap by introducing technology through stories
                            that encourage curiosity, build confidence, and help girls see themselves as
                            creators, risk-takers, and innovators shaping Africa&apos;s digital future.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
}
