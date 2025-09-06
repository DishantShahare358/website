import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import Link from "next/link";

const Hero = () => {
    return (
        <div className="px-4 lg:px-20">
            <div className="lg:h-[70vh] w-full bg-gradient-to-r from-[#BBFFE1] to-[#BBF6FE] rounded-3xl"
                style={{ backgroundImage: "url('/bootcampbg.webp')", backgroundSize: "cover", backgroundPosition: "center" }}>
                <div className="lg:p-20 flex flex-col lg:flex-row gap-6 justify-between ">
                    <div className="h-full px-10 text-center lg:text-start">
                        <h2 className="text-[40px] mt-10 font-semibold leading-tight">Boot camps</h2>
                        <p className="text-lg mt-2">Launch, advance, or switch careers with hands-on learning and real-world projects. Gain industry-ready skills and fast-track your growth with expert guidance.</p>
                        <Link href={'https://hyresoo.app.link'} target="_blank">
                            <Button className="mt-4 h-12 px-10 rounded-full shadow-none">Download Now</Button>
                        </Link>
                    </div>
                    <img src="/bootcamp.webp" className="lg:h-[450px] mb-10" alt="" />
                </div>
            </div>
        </div>
    );
}

export default Hero;