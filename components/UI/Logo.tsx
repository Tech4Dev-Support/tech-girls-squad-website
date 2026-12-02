import Image from "next/image";
import Link from "next/link";




export default function Logo({ className = "w-[50.82px] md:w-18" }: { className?: string }) {
    return (
        <Link href={"/"} aria-label="Tech Girls Squad home">
            <Image
                src={"/landing_page_assets/logo.png"}
                alt=""
                height={500} width={500}
                className={`z-20 ${className}`}
            />
        </Link>
    )
}
