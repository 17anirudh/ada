"use client";

import Image from "next/image"
import type { ImageProps } from "next/image"
import { useState } from "react"
import { cn } from "@/lib/utils"

type T = "avatar" | "logo" | "banner" | "medium" | "full" | "carousel"

interface Props extends Omit<ImageProps, "src" | "alt" | "className" | "fill" | "sizes" | "onLoad"> {
    src: string;
    alt: string;
    look: T;
    className?: string;
}

const map: Record<T, { container: string; sizes: string }> = {
    avatar:   { container: "w-20 h-20 relative",                                    sizes: "80px" },
    logo:     { container: "w-20 relative aspect-square",                           sizes: "80px" },
    banner:   { container: "w-full relative aspect-video",                          sizes: "100vw" },
    medium:   { container: "h-70 relative aspect-square",                           sizes: "200px" },
    full:     { container: "w-[517px] h-[302px] relative",                          sizes: "517px" },
    carousel: { container: "relative aspect-video w-full overflow-hidden rounded-lg", sizes: "(max-width: 768px) 100vw, 50vw" },
}

export default function Img({ src, alt, look, className, ...props }: Props) {
    const [isLoading, setIsLoading] = useState(true)
    const { container, sizes } = map[look]

    return (
        <div className={cn(container, isLoading && "bg-gray-200 animate-pulse", "transition-opacity duration-300")}>
            <Image
                src={src}
                alt={alt}
                fill
                sizes={sizes}
                onLoad={() => setIsLoading(false)}
                {...props}
                className={cn("object-cover", isLoading && "invisible", className)}
            />
        </div>
    )
}