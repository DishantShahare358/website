'use client';
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const Hero = () => {
    const [search, setSearch] = useState("");
    const router = useRouter();

    const handleSearch = (e) => {
        e.preventDefault();
        router.push(`/search?job=${search}`);
    };

    return (
        <div className="px-4 lg:px-20">
            <div className="lg:h-[70vh] w-full bg-gradient-to-r from-[#BBFFE1] to-[#BBF6FE] rounded-3xl"
                style={{ backgroundImage: "url('/homebg.webp')", backgroundSize: "cover", backgroundPosition: "center" }}>
                <div className="lg:p-20 flex flex-col lg:flex-row gap-10 justify-between ">
                    <div className="h-full px-10 text-center lg:text-start">
                        <h2 className="text-[40px] mt-10 font-semibold leading-tight">Decide in 10 Sec</h2>
                        <p className="text-lg mt-4 max-w-screen-sm">Apply smarter, faster, and more efficiently with Hyreso. Scroll through jobs like <b>Reels</b>, filter easily, and apply in one click.</p>
                        <div className="hidden lg:flex items-center gap-4 mt-4 w-full bg-white p-2 rounded-md">
                            <Search className="text-muted-foreground" />
                            {/* <input type="text" placeholder="Search Company " className="border-r outline-none" /> */}
                            <input
                                type="text"
                                placeholder="Search Job Role "
                                className="outline-none flex-1"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                            <Button className="px-8" onClick={handleSearch}>Search Now</Button>
                        </div>
                        <div className="flex mt-6 gap-4 justify-center lg:justify-start">
                            <a href="https://hyresoo.app.link" target="_blank" rel="noopener noreferrer">
                                <img src="/apple.webp" className="h-12" alt="Download on App Store" />
                            </a>
                            <a href="https://hyresoo.app.link" target="_blank" rel="noopener noreferrer">
                                <img src="/google.webp" className="h-12" alt="Get it on Google Play" />
                            </a>
                        </div>
                    </div>
                    <img src="/hero.webp" className="lg:h-[450px] px-10 md:px-20 lg:px-0 mb-10" alt="" />
                </div>
            </div>
        </div>
    );
}

export default Hero;