"use client"

import { Gallery_Image_Type } from "@/types/types"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import Image from "next/image"
import React, { useCallback, useEffect, useRef, useState } from "react"

interface ImagePreviewerProps {
    images: Gallery_Image_Type[]
    selectedImage: string
    setSelectedImage: React.Dispatch<React.SetStateAction<string | null>>
    closeImage: () => void
}

export default function ImagePreviewer({
    images,
    selectedImage,
    setSelectedImage,
    closeImage,
}: ImagePreviewerProps) {
    const currentIndex = images.findIndex(
        (img) => img.id === selectedImage
    )

    const selected_image_object = images[currentIndex]

    const [imageLoaded, setImageLoaded] = useState(false)

    const goPrev = useCallback(() => {
        if (!images.length) return

        const prev = (currentIndex - 1 + images.length) % images.length
        setSelectedImage(images[prev].id)
    }, [currentIndex, images, setSelectedImage])

    const goNext = useCallback(() => {
        if (!images.length) return

        const next = (currentIndex + 1) % images.length
        setSelectedImage(images[next].id)
    }, [currentIndex, images, setSelectedImage])

    // Reset loader whenever the selected image changes
    useEffect(() => {
        setImageLoaded(false)
    }, [selectedImage])

    // Preload previous and next images
    useEffect(() => {
        if (!images.length || currentIndex === -1) return

        const prevIndex =
            (currentIndex - 1 + images.length) % images.length

        const nextIndex =
            (currentIndex + 1) % images.length

        const preloadImage = (src: string) => {
            const img = new window.Image()
            img.src = src
        }

        preloadImage(images[prevIndex].image_url)
        preloadImage(images[nextIndex].image_url)

    }, [currentIndex, images])

    const dialogRef = useRef<HTMLDivElement>(null)
    const stripRef = useRef<HTMLDivElement>(null)
    const firstScroll = useRef(true)

    // Keyboard support, and keep Tab inside the viewer while it is open
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") closeImage()
            if (e.key === "ArrowLeft") goPrev()
            if (e.key === "ArrowRight") goNext()

            if (e.key === "Tab" && dialogRef.current) {
                const focusable = dialogRef.current.querySelectorAll<HTMLElement>("button")
                if (!focusable.length) return
                const first = focusable[0]
                const last = focusable[focusable.length - 1]
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault()
                    last.focus()
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault()
                    first.focus()
                }
            }
        }

        window.addEventListener("keydown", onKey)

        return () => window.removeEventListener("keydown", onKey)
    }, [closeImage, goPrev, goNext])

    // When the viewer closes, put focus back on the photo that opened it.
    // Read during the first render, before the close button takes focus.
    const openerRef = useRef<HTMLElement | null>(
        typeof document !== "undefined" ? (document.activeElement as HTMLElement | null) : null
    )
    useEffect(() => {
        const opener = openerRef.current
        return () => opener?.focus()
    }, [])

    // Keep the current thumbnail in view, centred where possible
    useEffect(() => {
        const active = stripRef.current?.querySelector<HTMLElement>('[aria-current="true"]')
        if (!active) return
        active.scrollIntoView({
            behavior: firstScroll.current ? "auto" : "smooth",
            inline: "center",
            block: "nearest",
        })
        firstScroll.current = false
    }, [selectedImage])






    // handling swipe for mobile devices

    const touchStartX = useRef<number | null>(null)
    const touchStartY = useRef<number | null>(null)

    const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
        touchStartX.current = e.touches[0].clientX
        touchStartY.current = e.touches[0].clientY
    }

    const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
        if (touchStartX.current === null || touchStartY.current === null) return

        const touchEndX = e.changedTouches[0].clientX
        const touchEndY = e.changedTouches[0].clientY

        const diffX = touchStartX.current - touchEndX
        const diffY = touchStartY.current - touchEndY

        // Only navigate when the horizontal swipe is dominant
        if (Math.abs(diffX) > 50 && Math.abs(diffX) > Math.abs(diffY)) {
            if (diffX > 0) {
                goNext()
            } else {
                goPrev()
            }
        }

        touchStartX.current = null
        touchStartY.current = null
    }






    if (!selected_image_object) return null

    return (
        <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Photo preview"
            className="w-full h-dvh fixed inset-0 bg-black/90 z-50 flex flex-col">

            {/* Background image */}
            <div
                className="absolute inset-0 bg-cover bg-center scale-110"
                style={{
                    backgroundImage: `url(${selected_image_object.image_url})`
                }}
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/90" />

            <div
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="relative z-10 w-full h-full min-h-0 flex flex-col touch-pan-y">

                {/* Header: photo count and close button */}
                <div className="relative w-full h-27 md:h-16 shrink-0 flex justify-center">
                    <div className="mt-15 md:mt-4 h-8 min-w-18 px-4 rounded-full border border-primary flex items-center justify-center font-manrope font-medium text-base text-white">
                        {currentIndex + 1}/{images.length}
                    </div>

                    <button
                        onClick={closeImage}
                        aria-label="Close photo preview"
                        autoFocus
                        className="absolute top-13 right-3.5 md:top-2 md:right-16 size-12 flex items-center justify-center text-white cursor-pointer transition-colors duration-200 hover:text-primary"
                    >
                        <X aria-hidden="true" className="size-4 md:size-6" />
                    </button>
                </div>

                {/* Main image, with arrows on desktop */}
                <div className="flex-1 min-h-0 flex items-center justify-center pb-15.5 md:pb-6.5">
                    <div className="relative w-full flex items-center justify-center">

                        <button
                            onClick={goPrev}
                            aria-label="Previous photo"
                            className="absolute left-16 size-13 hidden md:flex items-center justify-center text-white cursor-pointer transition-colors duration-200 hover:text-primary"
                        >
                            <ChevronLeft aria-hidden="true" size={24} />
                        </button>

                        <div className="relative w-full h-73 md:w-214.25 md:max-w-[calc(100%-264px)] md:h-112.5 overflow-hidden">

                            {/* Skeleton */}
                            {!imageLoaded && (
                                <div className="absolute inset-0 bg-white/10 animate-pulse">
                                    <div className="w-full h-full flex items-center justify-center">
                                        <div className="w-10 h-10 rounded-full border-4 border-white/20 border-t-white/80 animate-spin" />
                                    </div>
                                </div>
                            )}

                            <Image
                                key={selected_image_object.id}
                                src={selected_image_object.image_url}
                                alt={`${selected_image_object.category} photo ${currentIndex + 1} of ${images.length}`}
                                fill
                                sizes="(max-width: 768px) 100vw, 860px"
                                priority
                                onLoad={() => setImageLoaded(true)}
                                onError={() => setImageLoaded(true)}
                                className={`
                                    object-cover object-center
                                    transition-opacity duration-500 ease-in-out
                                    ${imageLoaded ? "opacity-100" : "opacity-0"}
                                `}
                            />
                        </div>

                        <button
                            onClick={goNext}
                            aria-label="Next photo"
                            className="absolute right-20 size-13 hidden md:flex items-center justify-center text-white cursor-pointer transition-colors duration-200 hover:text-primary"
                        >
                            <ChevronRight aria-hidden="true" size={24} />
                        </button>
                    </div>
                </div>

                {/* Thumbnails */}
                <div ref={stripRef} className="w-full shrink-0 overflow-x-auto hide-scrollbar px-4 pb-13 md:pb-5">
                    <div className="w-fit flex items-center gap-1">
                        {images.map((image, i) => (
                            <button
                                type="button"
                                onClick={() => setSelectedImage(image.id)}
                                key={image.id}
                                aria-label={`Show photo ${i + 1} of ${images.length}`}
                                aria-current={selected_image_object.id === image.id ? "true" : undefined}
                                className={`
                                    relative shrink-0 w-16.5 h-13.75 md:w-30 md:h-25
                                    border-2 rounded-md cursor-pointer overflow-hidden
                                    transition-colors duration-200 hover:border-primary
                                    ${selected_image_object.id === image.id
                                        ? "border-primary"
                                        : "border-white"
                                    }
                                `}
                            >
                                <Image
                                    src={image.image_url}
                                    alt=""
                                    fill
                                    sizes="120px"
                                    className="object-center object-cover"
                                />
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
