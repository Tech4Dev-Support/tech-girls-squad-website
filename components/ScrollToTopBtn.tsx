"use client"

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function ScrollToTopBtn() {
    const [scrolled, setScrolled] = useState(false)
    // How far to lift the button so it doesn't cover the footer's bottom line
    const [lift, setLift] = useState(0)

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    }




    // This handles the scroll observer
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 200)

            const bottomLine = document.querySelector("footer > :last-child")
            const top = bottomLine ? bottomLine.getBoundingClientRect().top : Infinity
            setLift(Math.max(0, window.innerHeight - top))
        }

        handleScroll()
        window.addEventListener("scroll", handleScroll);
        window.addEventListener("resize", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
        };

    }, [])


    return (
        <button
            aria-label="Back to top"
            aria-hidden={!scrolled}
            tabIndex={scrolled ? 0 : -1}
            onClick={scrollToTop}
            style={{ transform: `translateY(-${lift}px)` }}
            className={`
             fixed z-30 bg-primary bottom-4 right-5 md:right-10 rounded-full
        border border-[#BE5492] size-12 md:size-15 flex items-center justify-center cursor-pointer
         hover:scale-90 transition-[opacity,scale] duration-100 ease-in-out
         ${scrolled ? "opacity-100" : "opacity-0 pointer-events-none"}
            `} >
            <ArrowUp color="#ffffff" aria-hidden="true" />
        </button>
    )
}
