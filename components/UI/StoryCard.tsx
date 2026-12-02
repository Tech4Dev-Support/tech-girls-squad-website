"use client";

import { Stories_interface } from "@/types/types"
import Image from "next/image"
import CustomButton from "./CustomButton"
import { useModal } from "../ModalContext"

interface StoryCardProps {
    data: Stories_interface,
    index: number
}

export default function StoryCard({ data }: StoryCardProps) {
    const { openModal } = useModal();
    const isAvailable = data.status === "Available";
    const tag = `Volume ${data.volume} — ${data.status}`;

    return (
        <div
            style={{ backgroundColor: data.bg_color }}
            className={`w-full flex flex-col md:flex-row items-center gap-5 md:gap-10 lg:gap-16 rounded-3xl px-5 md:px-10 lg:px-14
                ${isAvailable ? "py-6 md:py-16" : "py-6 md:py-10 shadow-[0px_0px_0px_1px_#00000033]"}`}>

            <div className="w-full md:w-50 lg:w-70 md:shrink-0 flex items-center justify-start md:justify-center gap-4">
                <div className="w-fit shrink-0 flex items-center justify-center">
                    <Image
                        src={data.image}
                        alt={`${data.title}, Volume ${data.volume}`}
                        width={isAvailable ? 750 : 280}
                        height={isAvailable ? 1062 : 172}
                        sizes="280px"
                        className={`hidden md:block h-auto ${isAvailable ? "md:w-45 lg:w-62.5 shadow-[0px_12px_28px_0px_#00000033]" : "md:w-50 lg:w-70"}`}
                    />

                    {/* mobile image */}
                    <Image
                        src={data.mobile_image}
                        alt={`${data.title}, Volume ${data.volume}`}
                        width={isAvailable ? 750 : 120}
                        height={isAvailable ? 1062 : 170}
                        sizes="120px"
                        className="block md:hidden w-30 h-auto rounded-md"
                    />
                </div>

                <div className="w-fit flex md:hidden flex-col items-start gap-1">
                    <small className="font-manrope font-medium text-base text-primary tracking-[0.02em]">{data.status}</small>
                    <small className="font-manrope font-medium text-base text-foreground tracking-[0.02em]">Volume {data.volume}</small>
                    <h3 className="font-fredoka text-xl font-medium text-dark leading-[normal]">{data.title}</h3>
                </div>
            </div>

            <div className="w-full md:flex-1 md:min-w-0 md:max-w-194.5 flex flex-col items-start gap-5 md:gap-8">
                <div className="w-full flex flex-col items-start gap-6">
                    <p className="hidden md:block font-manrope font-semibold text-base text-primary tracking-[0.32px] leading-[normal]">{tag}</p>

                    <div className="w-full flex flex-col items-start gap-4">
                        <h3 className="hidden md:block font-fredoka text-[28px] font-semibold text-dark leading-[normal]">{data.title}</h3>
                        <p className="hidden md:block font-manrope text-dark-gray text-lg tracking-[0.02em] leading-9">{data.description}</p>
                        <p className="block md:hidden font-manrope text-dark-gray text-base tracking-[0.02em] leading-[1.5]">{data.shortDescription}</p>
                    </div>
                </div>

                <div className="w-full flex flex-col md:flex-row md:flex-wrap md:items-center gap-3 md:gap-4">
                    {isAvailable ? (<>
                        <CustomButton
                            onClick={() => openModal("get-copy")}
                            className="w-full md:w-55">
                            Get Volume 1
                        </CustomButton>

                        <CustomButton
                            onClick={() => openModal("school")}
                            variant="outline"
                            className="w-full md:w-55 border-dark! text-dark! text-base! md:text-lg!">
                            Order for Your School
                        </CustomButton>
                    </>) : (
                        <CustomButton
                            onClick={() => openModal("donate")}
                            variant="outline"
                            className="w-full md:w-fit border-dark! text-dark!">
                            Fund the Next Volume
                        </CustomButton>
                    )}
                </div>
            </div>

        </div>
    )
}
