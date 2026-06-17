"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem
} from "@/components/ui/carousel"
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/ui/menubar"
import Link from "next/link";
import { usePathname } from "next/navigation";
import { paths, type T } from "@/lib/paths";
import Img from "./img";

export default function Header() {
    return (
        <header className="w-full flex flex-col items-center justify-center">
            <Banner />
            <Navigation />
        </header>
    )
}

function Navigation() {
    const pathname = usePathname();
    return (
        <Menubar className="w-full h-auto flex-wrap gap-5 justify-center items-center p-2">
            {paths.map((item, index) => (
                <MenubarMenu key={index}>
                    {item.routes ? (
                        <>
                            <MenubarTrigger
                                className={pathname === item.route ? "underline text-primary" : ""}
                            >
                                {item.label}
                            </MenubarTrigger>
                            <MenubarContent className="bg-primary">
                                {item.routes.map((sub, i) => (
                                    <SubMenu key={i} item={sub} />
                                ))}
                            </MenubarContent>
                        </>
                    ) : (
                        <MenubarTrigger className="capitalize cursor-pointer">
                            <Link href={item.route}>{item.label}</Link>
                        </MenubarTrigger>
                    )}
                </MenubarMenu>
            ))}
        </Menubar>
    )
}

function SubMenu({ item }: { item: T }) {
    if (!item.routes) {
        return (
            <MenubarItem>
                <Link href={item.route}>{item.label}</Link>
            </MenubarItem>
        );
    }

    return (
        <MenubarSub>
            <MenubarSubTrigger className="capitalize cursor-pointer">{item.label}</MenubarSubTrigger>
            <MenubarSubContent className="bg-primary">
                {item.routes.map((sub: any, i: number) => (
                    <SubMenu key={i} item={sub} />
                ))}
            </MenubarSubContent>
        </MenubarSub>
    );
}

function Banner() {
    return (
        <div className="flex flex-wrap justify-between items-center w-full p-2 sm:p-8 bg-primary">
            <Img
                src="/logo.webp"
                alt="ADA Logo"
                look="avatar"
                className="overflow-hidden rounded-full hover:scale-110 transition-transform duration-200"
                draggable={false}
            />
            <ul className="text-background list-none list-inside">
                <li>Aeronautical Defence Agency</li>
                <li>Autonomous Body - Ministry of Defence, Govt of India</li>
                <li>P.B.No. 1718, Vimanpura Post</li>
                <li>Bengalore - 560 017</li>
            </ul>
        </div>
    )
}