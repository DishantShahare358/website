'use client'
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import Link from "next/link";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <div className="p-4 lg:px-40 lg:py-6 flex justify-between items-center">
            <Link href={'/'}>
                <img src="/logo.svg" className="h-9 lg:h-12" alt="" />
                {/* <h2 className="text-2xl font-semibold">Hyreso</h2> */}
            </Link>
            <div className="hidden md:flex">
                <Link href="/"><p className="px-4">Home</p></Link>
                <Link href="/bootcamp"><p className="px-4">Bootcamp</p></Link>
                <Link href="/career-consultation"><p className="px-4">Career Consultation</p></Link>
            </div>
            <Link href={'https://hyresoo.app.link/'} target="_blank">
                <Button className="hidden md:flex bg-gradient-to-r from-[#1FFF9A] to-[#1EE3FF] text-black font-medium h-12 px-10 rounded-full shadow-none">Download Now</Button>
            </Link>
            <Menu className="md:hidden cursor-pointer" onClick={toggleMenu} />
            {isOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50" onClick={toggleMenu}>
                    <div className="absolute top-14 left-0 right-0 bg-white p-4 transition-transform transform translate-y-full animate-slide-up">
                        <Link href="/"><p className="pb-4">Home</p></Link>
                        <Link href="/bootcamp"><p className="pb-4">Bootcamp</p></Link>
                        <Link href="/career-consultation"><p className="pb-4">Career Consultation</p></Link>
                        <Link href={'https://hyresoo.app.link/'} target="_blank">
                            <Button className="bg-gradient-to-r from-[#1FFF9A] to-[#1EE3FF] text-black font-medium h-12 px-10 rounded-full shadow-none">Download Now</Button>
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Navbar;
