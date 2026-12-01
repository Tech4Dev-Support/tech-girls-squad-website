"use client"


import { bring_it_to_life_data } from "@/data/bring_it_to_life_data";
import BringItToLifeCard from "./UI/BringItToLifeCard";
import gsap from "gsap";
import { useLayoutEffect, useRef } from "react";


export default function BringItToLife() {
    const sectionRef = useRef<HTMLElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);



    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const cards = gsap.utils.toArray<HTMLElement>(".bring-it-to-life-card");

            gsap.fromTo(
                cards,
                {
                    y: "200%",
                },
                {
                    y: 0,
                    duration: 0.4,
                    ease: "power2.out",
                    stagger: 0.2,

                    scrollTrigger: {
                        trigger: cardsRef.current,
                        start: "top 80%",
                        toggleActions: "play none none none",
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="bg-section px-6 md:px-16 pt-6 pb-14 md:pt-14 md:pb-20 flex justify-center overflow-hidden">

            <div className="w-full max-w-289.75 flex flex-col items-start gap-6">
                <h2 className="font-manrope font-semibold text-base md:text-lg text-primary tracking-[0.02em] leading-[1.5] md:leading-[normal]">
                    How we bring it to life
                </h2>

                <div
                    ref={cardsRef}
                    className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-9.5">
                    {bring_it_to_life_data.map((data, i) => (
                        <div
                            key={i}
                            className="bring-it-to-life-card w-full"
                        >
                            <BringItToLifeCard data={data} />
                        </div>
                    ))}
                </div>
            </div>

        </section>
    )
}
