"use client"

import { footer_explore_data, footer_get_involved_data, footer_social_links } from "@/data/footer_data";
import Logo from "./UI/Logo";
import Link from "next/link";
import { useModal } from "./ModalContext";





export default function Footer() {
    const { openModal } = useModal();


    const handleClick = (title: string) => {
        switch (title) {

            case "Become a Partner":
                openModal("partner")
                break

            case "Make a Donation":
                openModal("donate")
                break


            case "Gift a Book":
                openModal("gift-copy")
                break

            case "Get Volume 1":
                openModal("get-copy")
                break

            default:
                break;

        }

    }


    const linkClasses = "w-fit text-left font-manrope font-semibold text-base text-background leading-[normal] whitespace-nowrap cursor-pointer hover:text-primary duration-200 ease-in-out transition-all"
    const bottomText = "font-manrope font-normal text-sm lg:text-base xl:text-[length:clamp(14px,1.111vw,16px)] tracking-[0.02em] leading-[normal] text-[#A5A5A5] lg:whitespace-nowrap"

    return (
        <footer className="bg-dark pt-12 lg:pt-20 pb-8 lg:pb-16 flex flex-col gap-10 lg:gap-16">

            {/* top section  */}
            <div className="px-6 lg:px-16 flex flex-col lg:flex-row items-start gap-10 lg:gap-x-[clamp(40px,calc((100%_-_897px)_/_3),112px)] w-full">

                <div className="w-full lg:w-88 lg:shrink lg:min-w-0 flex flex-col items-start gap-5 lg:gap-8">
                    <Logo className="w-[50.82px]" />

                    <div className="flex flex-col gap-4 lg:gap-6">
                        <p className="font-manrope font-normal text-base lg:text-lg tracking-[0.02em] leading-[1.4] lg:leading-[normal] text-background">
                            An advocacy book by Tech4Dev, delivered through Women Techsters.</p>

                        <div className="w-fit flex items-center gap-2">
                            {footer_social_links.map((social_link, i) => {

                                const Icon = social_link.icon

                                return (
                                    <Link
                                        aria-label={`Tech4DevHQ on ${social_link.name}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="size-10 rounded-full shrink-0 bg-[#353535] flex items-center justify-center hover:bg-primary duration-200 ease-in-out transition-all"
                                        key={i}
                                        href={social_link.url} >
                                        <Icon />
                                    </Link>
                                )
                            })}
                        </div>
                    </div>
                </div>

                <div className="lg:w-21.25 lg:shrink-0 flex flex-col items-start gap-5 lg:gap-8">
                    <h3 className="font-fredoka font-bold text-base text-background leading-[normal]">Explore</h3>

                    <div className="flex flex-col items-start gap-4 lg:gap-6">
                        {footer_explore_data.map((data, i) => (
                            <Link
                                className={linkClasses}
                                key={i}
                                href={data.path} >
                                {data.label}
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="lg:w-33.75 lg:shrink-0 flex flex-col items-start gap-5 lg:gap-8">
                    <h3 className="font-fredoka font-bold text-base text-background leading-[normal]">Get Involved</h3>

                    <div className="flex flex-col items-start gap-4 lg:gap-6">
                        {footer_get_involved_data.map((data, i) => (
                            <button
                                type="button"
                                onClick={() => handleClick(data.label)}
                                className={linkClasses}
                                key={i} >
                                {data.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="w-full lg:w-81.25 lg:shrink lg:min-w-0 flex flex-col items-start gap-5 lg:gap-8">
                    <h3 className="font-fredoka font-bold text-base text-background leading-[normal]">Connect</h3>

                    <div className="w-full flex flex-col items-start gap-4 lg:gap-6 font-manrope font-semibold text-[15px] lg:text-base leading-5 lg:leading-[1.4] text-background">
                        <p>7, Omo Ighodalo Street, Ogudu GRA,<br />
                            Ogudu, Lagos, Nigeria</p>

                        <p>No 9, Tema Street, Wuse Zone 6, Abuja,<br />
                            Nigeria</p>

                        <p>110 W Randol Mill Road State 240 Arlington<br />
                            Texas 76011, USA</p>

                        <Link
                            href={"mailto:enquiries@tech4dev.com"}
                            className="hover:text-primary duration-200 ease-in-out transition-all"
                        >
                            enquiries@tech4dev.com</Link>

                        <a
                            href="tel:+2349133151674"
                            className="underline underline-offset-2 hover:text-primary duration-200 ease-in-out transition-all"
                        >
                            +234 913 315 1674</a>
                    </div>
                </div>

            </div>

            {/* bottom section  */}
            <div className="mx-6 lg:mx-3.25 border-t-[0.5px] border-[#A5A5A5] pt-6 lg:pt-8
                flex flex-col lg:flex-row lg:flex-wrap xl:flex-nowrap lg:items-center lg:justify-center gap-3 lg:gap-x-12.5 xl:gap-x-[clamp(24px,3.472vw,50px)] lg:gap-y-3">

                <p className={bottomText}>Expanding possibilities for African girls.</p>

                <p className={bottomText}>
                    Copyright © Technology for Social Change and Development Initiative
                    {" "}
                    {new Date().getFullYear()}
                </p>

                <div className="w-fit flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-2">
                    <Link href={"#"} className={`${bottomText} hover:text-primary duration-200 ease-in-out transition-all`}>
                        Privacy Policy<span aria-hidden="true" className="hidden lg:inline"> .</span>
                    </Link>

                    <Link href={"#"} className={`${bottomText} hover:text-primary duration-200 ease-in-out transition-all`}>
                        Terms of Use<span aria-hidden="true" className="hidden lg:inline"> .</span>
                    </Link>

                    <Link href={"#"} className={`${bottomText} hover:text-primary duration-200 ease-in-out transition-all`}>
                        Refund & Delivery Policy
                    </Link>
                </div>

            </div>

        </footer>
    )
}
