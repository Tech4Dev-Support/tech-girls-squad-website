"use client";

import { Ways_To_Help_interface } from "@/types/types";
import CustomButton from "./CustomButton";
import { useModal } from "../ModalContext";

interface HelpCardProps {
    data: Ways_To_Help_interface;
}

export default function HelpCard({ data }: HelpCardProps) {
    const { openModal } = useModal();

    const handleCardClick = () => {
        if (data.buttonText === "Get Volume 1") {
            openModal("get-copy");
        } else if (data.buttonText === "Gift a Copy") {
            openModal("gift-copy");
        } else if (data.buttonText === "Make a Donation") {
            openModal("donate");
        } else if (data.buttonText === "Become a Partner") {
            openModal("partner");
        } else {
            openModal("get-copy");
        }
    };

    return (
        <div className="relative h-full min-h-63 lg:min-h-79.25 w-full bg-background rounded-3xl overflow-hidden
            flex flex-col justify-between px-6 pt-11 pb-6 lg:px-8 lg:pt-12 lg:pb-12">

            <div
                aria-hidden="true"
                style={{ backgroundColor: data.spotColor }}
                className="absolute rounded-full size-27.5 -top-10 -right-7.5 lg:size-50 lg:-top-24.75 lg:-right-16"
            />

            <div className="relative z-10 flex flex-col gap-2 lg:gap-8">
                <h3 className="font-fredoka font-semibold text-xl text-dark leading-[normal] lg:font-manrope lg:font-bold lg:text-2xl">
                    {data.heading}
                </h3>
                <p className="font-manrope text-sm text-foreground leading-[1.5] lg:text-base lg:leading-[normal] lg:tracking-[0.02em]">
                    {data.content}
                </p>
            </div>

            <CustomButton
                onClick={handleCardClick}
                className="relative z-10 w-full">
                {data.buttonText}
            </CustomButton>
        </div>
    );
}
