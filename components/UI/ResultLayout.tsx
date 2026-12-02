import Image from "next/image";

// Shared layout for the result pages (order and donation success, payment
// failed): illustration on the left (on top on phones), text on the right.
// Sizes follow the final Figma design.
export default function ResultLayout({
  image,
  imageAlt = "",
  imageClassName,
  title,
  children,
}: {
  image: string;
  imageAlt?: string;
  imageClassName: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-dvh flex flex-col md:flex-row items-center justify-center gap-9 md:gap-16 px-6 py-10 md:px-16">
      <div className="w-full md:w-140 shrink-0 flex items-center justify-center">
        <Image
          src={image}
          alt={imageAlt}
          width={1000}
          height={1000}
          sizes="(min-width: 768px) 560px, 260px"
          className={`h-auto ${imageClassName}`}
          priority
        />
      </div>

      <div className="w-full md:w-135 shrink-0 flex flex-col items-center md:items-start text-center md:text-start">
        <h1 className="text-black text-[28px] md:text-[56px] font-fredoka font-bold leading-[1.2]">
          {title}
        </h1>
        {children}
      </div>
    </main>
  );
}
