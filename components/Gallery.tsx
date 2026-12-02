"use client"


import { gallery_images } from "@/data/gallery_images";
import { Gallery_Image_Type } from "@/types/types";
import Image from "next/image";
import gsap from "gsap";
import { useRef, useState, useEffect } from "react";
import ImagePreviewer from "./ImagePreviewer";



export default function GallerySection() {

    const [category, setCategory] = useState<Gallery_Image_Type["category"]>("Advocacy Visits")
    const galleryRef = useRef<HTMLDivElement>(null);
    const [selectedImage, setSelectedImage] = useState<string | null>(null)
    const [showImage, setShowImage] = useState(false)


    // The filtered images based on category
    const images = gallery_images.filter((img) =>
        img.category === category
    )



    // This function handles animation on category change
    const handleCategoryChange = (newCategory: Gallery_Image_Type["category"]) => {
        if (newCategory === category) return;

        gsap.to(galleryRef.current, {
            opacity: 0,
            duration: 0.2,
            ease: "power2.inOut",
            onComplete: () => {
                setCategory(newCategory);
            }
        });
    };



    // the animation is called when the category value changes
    useEffect(() => {
        gsap.to(galleryRef.current, {
            opacity: 1,
            duration: 0.2,
            ease: "power2.out",
        });
    }, [category]);




    // Disable scrolling when an image is being viewed
    useEffect(() => {
        if (!showImage) return

        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = "hidden"

        return () => {
            document.body.style.overflow = previousOverflow
        }
    }, [showImage])




    const openImage = (index: number) => {
        setSelectedImage(images[index].id)
        setShowImage(true)
    }

    // One photo in the mosaic. Index is the photo's position in the category.
    const tile = (index: number, className: string, sizes: string) => (
        <button
            type="button"
            onClick={() => openImage(index)}
            aria-label={`Open photo ${index + 1} of ${images.length}`}
            className={`w-full h-50 bg-gray-50 rounded-xl md:rounded-2xl relative overflow-hidden cursor-pointer group ${className}`}>
            <Image
                src={images[index].image_url}
                alt=""
                fill
                sizes={sizes}
                className="object-cover object-center group-hover:scale-105 duration-400 ease-in-out" />
        </button>
    )

    const tabClasses = (active: boolean) => `flex-1 md:flex-none md:w-42.75 h-11 px-4 rounded-3xl flex items-center justify-center
        font-manrope font-semibold text-base cursor-pointer whitespace-nowrap transition-all duration-200 ease-in-out
        ${active ? "bg-background text-dark shadow-[0px_1px_3px_0px_#00000014]" : "text-foreground bg-transparent"}`

    return (
        <section
            id="gallery"
            className="scroll-mt-20 px-6 md:px-16 py-10 md:py-20 flex flex-col items-center gap-6 md:gap-10">

            {/* Heading */}
            <div className="w-full flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-10">
                <div className="flex flex-col gap-4 max-w-186.5">
                    <h2 className="font-fredoka text-2xl md:text-4xl font-bold text-[#232323] leading-[normal]">
                        A little look at our journey
                    </h2>

                    <p className="font-manrope text-[#646464] text-base md:text-lg tracking-[0.02em] leading-[1.5] md:leading-[normal]">
                        Special moments that capture the work, milestones and progress behind our journey.
                    </p>
                </div>

                <div className="w-full md:w-fit shrink-0 bg-section flex gap-1.5 items-center p-2 rounded-[28px]">
                    <button
                        type="button"
                        aria-pressed={category === "Advocacy Visits"}
                        onClick={() => handleCategoryChange("Advocacy Visits")}
                        className={tabClasses(category === "Advocacy Visits")}>
                        Advocacy Visits
                    </button>

                    <button
                        type="button"
                        aria-pressed={category === "Book Launch"}
                        onClick={() => handleCategoryChange("Book Launch")}
                        className={tabClasses(category === "Book Launch")}>
                        Book Launch
                    </button>
                </div>
            </div>

            {/* Images: two columns on desktop, one stack on phones */}
            <div
                ref={galleryRef}
                className="w-full grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">

                <div className="flex flex-col gap-3 md:gap-4">
                    {tile(0, "md:h-82.5", "(min-width: 768px) 50vw, 100vw")}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                        {tile(2, "md:h-65", "(min-width: 768px) 25vw, 100vw")}
                        {tile(3, "md:h-65", "(min-width: 768px) 25vw, 100vw")}
                    </div>
                </div>

                <div className="flex flex-col gap-3 md:gap-4">
                    {tile(1, "md:h-54", "(min-width: 768px) 50vw, 100vw")}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                        {tile(4, "md:h-93.5", "(min-width: 768px) 25vw, 100vw")}
                        {tile(5, "md:h-93.5", "(min-width: 768px) 25vw, 100vw")}
                    </div>
                </div>
            </div>

            {showImage && selectedImage !== null && (
                <ImagePreviewer
                    setSelectedImage={setSelectedImage}
                    selectedImage={selectedImage}
                    images={images}
                    closeImage={() => setShowImage(false)}
                />
            )}

        </section>
    )
}
