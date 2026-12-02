"use client"

import { navlinks } from "@/data/nav_data";
import CustomButton from "./UI/CustomButton";
import Logo from "./UI/Logo";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useModal } from "./ModalContext";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const { openModal } = useModal();

    // This handles the scroll observer
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // A section link (#about, #impact and so on) does nothing when that
    // section is already in the address bar, so a second click on the same
    // menu, card or footer link would not move the page. Scroll it ourselves.
    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            const link = (e.target as Element | null)?.closest?.('a[href^="#"]');
            const id = link?.getAttribute("href")?.slice(1);
            if (!id || window.location.hash !== `#${id}`) return;
            document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        };
        document.addEventListener("click", onClick);
        return () => document.removeEventListener("click", onClick);
    }, []);

    // Close the phone menu with the Escape key
    useEffect(() => {
        if (!showMobileMenu) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setShowMobileMenu(false);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [showMobileMenu]);

    // Prevent scrolling when the mobile navbar is open
    useEffect(() => {
        if (showMobileMenu) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }

        return () => {
            document.body.style.overflow = "";
        };
    }, [showMobileMenu]);

    // White over the hero and over the open menu, purple on the white bar
    const barColour = scrolled && !showMobileMenu ? "bg-primary" : "bg-background";

    return (
        <>
            <nav
                className={`
        w-full px-5 md:px-16 py-2.5 md:py-3.5
        flex items-center justify-between
        fixed top-0 left-0 transition-all duration-300 ease-in-out
        ${scrolled && !showMobileMenu ? "bg-background" : "bg-transparent"}
        z-50
    `}
            >

                <Logo />

                <div className=" w-fit hidden md:flex items-center justify-start  gap-6  ">
                    <ul className="w-fit flex items-center gap-6 ">
                        {navlinks.map((link, i) => (
                            <li
                                key={i}
                                className={`
                            text-base font-semibold
                            font-manrope cursor-pointer  transition-all duration-100 ease-in-out
                            ${scrolled ? "text-dark " : "text-background"}
                            `}
                            >
                                <Link
                                    href={link.path}
                                    className=" hover:text-primary transition-all duration-200 ease-in-out "
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <CustomButton
                        onClick={() => openModal("get-copy")}
                        variant="primary"
                    >
                        Get Volume 1
                    </CustomButton>
                </div>

                {/* Menu button */}
                <button
                    onClick={() => setShowMobileMenu((prev) => !prev)}
                    aria-label={showMobileMenu ? "Close menu" : "Open menu"}
                    aria-expanded={showMobileMenu}
                    aria-controls="mobile-menu"
                    className="relative z-60 flex h-8 w-8 items-center justify-center md:hidden cursor-pointer"
                >
                    {/* Top / first bar */}
                    <span
                        className={`absolute h-0.5 rounded-3xl transition-all duration-300 ${barColour}
            ${showMobileMenu ? "w-7 rotate-45" : "w-6 -translate-y-2"}
        `}
                    />

                    {/* Middle bar */}
                    <span
                        className={`absolute h-0.5 w-6 rounded-3xl transition-opacity duration-200 ${barColour}
            ${showMobileMenu ? "opacity-0" : "opacity-100"}
        `}
                    />

                    {/* Bottom bar */}
                    <span
                        className={`absolute h-0.5 rounded-3xl transition-all duration-300 ${barColour}
            ${showMobileMenu ? "w-7 -rotate-45" : "w-6 translate-y-2"}
        `}
                    />
                </button>
            </nav>





            {/* overlay  */}
            {showMobileMenu && (
                <div
                    aria-hidden="true"
                    onClick={() => setShowMobileMenu(false)}
                    className="fixed inset-0 h-dvh w-full z-35 bg-black/50 md:hidden" />
            )}




            {/* Mobile menu  */}
            < div
                id="mobile-menu"
                // While closed, keep the menu out of the keyboard's Tab order
                inert={!showMobileMenu}
                className={`
        fixed top-0 left-0 w-full z-40 md:hidden
        transition-all duration-300 ease-in-out
        ${showMobileMenu
                        ? "translate-y-0 opacity-100 pointer-events-auto"
                        : "-translate-y-full opacity-0 pointer-events-none"
                    }
    `}
            >
                <div className="w-full bg-white mt-16 px-6 pt-4 pb-9.5 flex flex-col items-start gap-6 h-fit shadow-[0px_8px_24px_0px_#00000026]">
                    <ul className="w-full flex flex-col items-start">
                        {navlinks.map((link, i) => (
                            <li
                                key={i}
                                className="w-full border-b border-section"
                            >
                                <Link
                                    onClick={() => setShowMobileMenu(false)}
                                    className="w-full block py-4 font-manrope font-normal text-lg leading-[1.366] text-black"
                                    href={link.path}>
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <CustomButton
                        onClick={() => {
                            setShowMobileMenu(false);
                            openModal("get-copy");
                        }}
                        className="w-full!"
                        variant="primary"
                    >
                        Get Volume 1
                    </CustomButton>
                </div>
            </div >
        </>
    );
}
