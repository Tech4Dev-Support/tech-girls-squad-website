import { Bring_it_to_life_data_interface } from "@/types/types"
import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useModal } from "../ModalContext"



interface BringItToLifeCardProps {
    data: Bring_it_to_life_data_interface
}

export default function BringItToLifeCard({ data }: BringItToLifeCardProps) {
    const { openModal } = useModal();



    const handleCardClick = () => {
        if (data.action === "partner") {
            openModal("partner");
        }
    };



    const linkClasses = "font-manrope font-semibold text-lg tracking-[0.36px] leading-[normal] flex items-center justify-start gap-2 text-dark group-hover:text-primary transition-colors cursor-pointer after:absolute after:inset-0 after:content-['']";

    return (
        <div className="relative w-full h-full md:h-107 bg-background flex flex-col items-start rounded-3xl
         shadow-[0px_4px_4px_0px_#0000001A] overflow-hidden
         transition-all duration-300 ease-out hover:-translate-y-4 hover:shadow-[0px_16px_32px_0px_#0000001F] group">

            <div className="relative h-47.5 md:h-50 w-full shrink-0 overflow-hidden bg-dark">
                <Image
                    src={data.image}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 361px, (min-width: 768px) 50vw, 100vw"
                    className={data.image_fit === "contain" ? "object-contain" : "object-cover object-center"}
                />
            </div>

            <div className="w-full flex-1 flex flex-col items-start justify-between gap-5 px-6 pt-5 pb-6 md:pt-6 md:pb-8">
                <div className="w-full flex flex-col gap-3">
                    <h3 className="text-black font-fredoka font-medium text-xl md:text-2xl leading-[normal]">{data.heading}</h3>
                    <p className="font-manrope font-normal text-dark-gray text-sm md:text-base leading-[1.5] md:leading-[normal] md:tracking-[0.32px]">{data.paragraph}</p>
                </div>

                {data.action === "partner" ? (
                    <button
                        type="button"
                        onClick={handleCardClick}
                        className={linkClasses}
                    >
                        {data.link_text}
                        <ArrowRight size={24} strokeWidth={1.5} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-2" />
                    </button>
                ) : (
                    <Link
                        href={data.path}
                        className={linkClasses}
                    >
                        {data.link_text}
                        <ArrowRight size={24} strokeWidth={1.5} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-2" />
                    </Link>
                )}
            </div>

        </div>
    )
}
