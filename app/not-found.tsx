import Image from "next/image"
import Link from "next/link"

export default function NotFound() {
    return (
        <main className="w-screen h-[80vh] z-100 bg-black text-xl inset-0 flex flex-col justify-center items-center gap-8">
            <Image 
                src="https://gifdb.com/images/high/sunrise-ocean-pixel-fxxn1c95tqe1wzbo.webp" 
                alt="404" 
                width={300} 
                height={300} 
            />
            <h1 className="text-4xl font-bold">404</h1>
            <p className="text-lg">Page under construction</p>
            <Link href="/" className="text-blue-500 hover:underline p-4 border rounded-4xl">Go back home</Link>
        </main>
    )
}